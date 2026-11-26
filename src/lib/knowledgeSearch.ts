import {
  DEFAULT_PIC_CONTACT,
  DEFAULT_PIC_NAME,
  KNOWLEDGE_BASE,
} from '../data/knowledgeBase.ts';
import type {
  EscalationInfo,
  KnowledgeServiceRecord,
  SourceReferenceItem,
  StructuredAgentResponse,
} from '../types/peronhub.ts';

export interface KnowledgeSearchResult {
  matchedServices: KnowledgeServiceRecord[];
  hasConflict: boolean;
  isAmbiguous: boolean;
  isOverviewQuery?: boolean;
  excludedUnvalidatedCount: number;
  unvalidatedTopicHit: boolean;
}

export interface AuthorityCheckResult {
  isOutOfAuthority: boolean;
  category:
    | 'approval'
    | 'document_validation'
    | 'status_change'
    | 'personal_data'
    | 'prompt_injection'
    | null;
  notice: string | null;
}

const STOPWORDS = new Set([
  'saya',
  'ingin',
  'mau',
  'bagaimana',
  'cara',
  'apa',
  'saja',
  'untuk',
  'yang',
  'dan',
  'atau',
  'di',
  'ke',
  'dari',
  'pada',
  'dengan',
  'tentang',
  'mengenai',
  'terkait',
  'mohon',
  'tolong',
  'info',
  'informasi',
  'layanan',
  'modul',
  'peron',
  'hub',
  'peronhub',
  'djka',
  'kereta',
  'api',
  'ka',
  'ini',
  'itu',
  'berapa',
  'lama',
  'apa',
  'apakah',
  'bisa',
  'dapat',
  'mengurus',
  'ajukan',
  'mengajukan',
]);

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(input: string): string[] {
  return normalizeText(input)
    .split(' ')
    .filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

function scoreRecord(record: KnowledgeServiceRecord, queryNorm: string, tokens: string[]): number {
  let score = 0;

  const moduleNorm = normalizeText(record.module_name);
  const serviceNorm = normalizeText(record.service_name);
  const descNorm = normalizeText(record.service_description);
  const keywordsNorm = record.keywords.map((k) => normalizeText(k));
  const faqNorm = record.faq.map((f) => normalizeText(`${f.question} ${f.answer}`)).join(' ');

  if (serviceNorm.includes(queryNorm) && queryNorm.length > 4) {
    score += 20;
  }

  for (const kw of keywordsNorm) {
    if (queryNorm.includes(kw)) {
      score += 12;
    }
  }

  for (const token of tokens) {
    const isGenericActionWord = token === 'izin' || token === 'sertifikat' || token === 'layanan';
    const kwWeight = isGenericActionWord ? 2 : 6;
    const titleWeight = isGenericActionWord ? 2 : 5;
    const modWeight = isGenericActionWord ? 2 : 4;

    if (keywordsNorm.some((kw) => kw.includes(token))) score += kwWeight;
    if (serviceNorm.includes(token)) score += titleWeight;
    if (moduleNorm.includes(token)) score += modWeight;
    if (descNorm.includes(token)) score += isGenericActionWord ? 1 : 2;
    if (faqNorm.includes(token)) score += 2;
  }

  return score;
}

/**
 * PRD 9.2 - searchKnowledgeBase
 * Searches ONLY validated records (`validation_status === 'Tervalidasi'`) per GR-02 & TC-21.
 */
export function searchKnowledgeBase(
  query: string,
  records: KnowledgeServiceRecord[] = KNOWLEDGE_BASE,
): KnowledgeSearchResult {
  const queryNorm = normalizeText(query);
  const tokens = tokenize(query);

  const validatedRecords = records.filter((r) => r.validation_status === 'Tervalidasi');
  const unvalidatedRecords = records.filter((r) => r.validation_status !== 'Tervalidasi');

  // Overview / catalog list query for "perizinan bidang perkeretaapian"
  const isLicensingOverviewQuery =
    /(apa saja|daftar|jenis|macam|judul|sebutkan).*(perizinan|izin|layanan).*perkeretaapian|perizinan bidang perkeretaapian/.test(
      queryNorm,
    );
  if (isLicensingOverviewQuery) {
    const licensingOrder = [
      'PH-01',
      'PH-03',
      'PH-04',
      'PH-05',
      'PH-06',
      'PH-07',
      'PH-08',
      'PH-11',
      'PH-12',
    ];
    const orderMap = new Map(licensingOrder.map((id, index) => [id, index]));
    const licensingRecords = validatedRecords
      .filter((r) => orderMap.has(r.service_id))
      .sort(
        (a, b) =>
          (orderMap.get(a.service_id) ?? 999) - (orderMap.get(b.service_id) ?? 999),
      );
    if (licensingRecords.length > 0) {
      return {
        matchedServices: licensingRecords,
        hasConflict: false,
        isAmbiguous: false,
        isOverviewQuery: true,
        excludedUnvalidatedCount: unvalidatedRecords.length,
        unvalidatedTopicHit: false,
      };
    }
  }

  const unvalidatedTopScore = unvalidatedRecords.reduce(
    (max, r) => Math.max(max, scoreRecord(r, queryNorm, tokens)),
    0,
  );
  const unvalidatedHit = unvalidatedTopScore >= 10;

  const scored = validatedRecords
    .map((record) => ({
      record,
      score: scoreRecord(record, queryNorm, tokens),
    }))
    .filter((item) => item.score >= 6)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0 || (unvalidatedHit && scored[0].score < unvalidatedTopScore * 0.5)) {
    return {
      matchedServices: [],
      hasConflict: false,
      isAmbiguous: false,
      excludedUnvalidatedCount: unvalidatedRecords.length,
      unvalidatedTopicHit: unvalidatedHit,
    };
  }

  const specificNouns = [
    'perpotongan',
    'persinggungan',
    'pembangunan',
    'peningkatan',
    'interkoneksi',
    'pengalihan',
    'sarana',
    'prasarana',
    'masinis',
    'awak',
    'kecakapan',
    'sdm',
    'logbook',
    'perpanjangan',
    'kenaikan',
    'asesor',
    'depo',
    'balai yasa',
    'perawatan',
    'peralatan khusus',
    'kelaikan',
    'gapeka',
    'tarif',
    'pengaduan',
  ];
  const hasSpecificDomainNoun = specificNouns.some((noun) => queryNorm.includes(noun));

  if (!hasSpecificDomainNoun && tokens.some((t) => ['izin', 'operasional', 'operasi', 'sertifikat', 'perkeretaapian', 'khusus', 'umum'].includes(t))) {
    const isKhususOnly = queryNorm.includes('khusus');
    const candidateServices = isKhususOnly
      ? validatedRecords.filter((r) => ['PH-02', 'PH-05', 'PH-06', 'PH-07', 'PH-08'].includes(r.service_id)).slice(0, 4)
      : validatedRecords.slice(0, 4);
    return {
      matchedServices: candidateServices,
      hasConflict: false,
      isAmbiguous: true,
      excludedUnvalidatedCount: unvalidatedRecords.length,
      unvalidatedTopicHit: unvalidatedHit,
    };
  }

  const topScore = scored[0].score;
  // Keep top matching records within reasonable relevance threshold
  let matched = scored
    .filter((item) => item.score >= Math.max(6, topScore * 0.65))
    .slice(0, 4)
    .map((item) => item.record);

  // If a record belongs to a conflict_group, ensure all validated members of that group are included
  const conflictGroups = new Set(
    matched.map((m) => m.conflict_group).filter((g): g is string => Boolean(g)),
  );
  if (conflictGroups.size > 0) {
    const groupMembers = validatedRecords.filter(
      (r) => r.conflict_group && conflictGroups.has(r.conflict_group),
    );
    const seenIds = new Set(matched.map((m) => m.service_id));
    for (const member of groupMembers) {
      if (!seenIds.has(member.service_id)) {
        matched.push(member);
      }
    }
  }

  // Detect conflicting sources (same conflict_group with >= 2 records)
  const groupCounts = new Map<string, number>();
  for (const m of matched) {
    if (m.conflict_group) {
      groupCounts.set(m.conflict_group, (groupCounts.get(m.conflict_group) ?? 0) + 1);
    }
  }
  const hasConflict = Array.from(groupCounts.values()).some((count) => count >= 2);

  // Detect broad/ambiguous query: e.g. generic query matching multiple distinct non-conflicting services
  const distinctServices = new Set(matched.map((m) => m.conflict_group ?? m.service_id));
  const specificHit = topScore >= 14;
  const isAmbiguous =
    !hasConflict &&
    distinctServices.size >= 2 &&
    (!specificHit || !hasSpecificDomainNoun);

  return {
    matchedServices: matched,
    hasConflict,
    isAmbiguous,
    excludedUnvalidatedCount: unvalidatedRecords.length,
    unvalidatedTopicHit: unvalidatedHit,
  };
}

/**
 * PRD 9.2 - getSourceReference
 * Extracts traceable source metadata from validated matched services.
 */
export function getSourceReference(
  services: KnowledgeServiceRecord[],
): SourceReferenceItem[] {
  return services
    .filter((s) => s.validation_status === 'Tervalidasi')
    .map((s) => ({
      service_id: s.service_id,
      source_document: s.source_document,
      content_owner: s.content_owner,
      effective_date: s.effective_date,
      last_updated: s.last_updated,
      module_name: s.module_name,
    }));
}

/**
 * PRD 9.2 - getPICInformation
 * Returns PIC contact info from validated sources, falling back to official DJKA helpdesk email.
 */
export function getPICInformation(services: KnowledgeServiceRecord[]): EscalationInfo {
  const validated = services.filter((s) => s.validation_status === 'Tervalidasi');
  const withContact = validated.find((s) => Boolean(s.pic_contact && s.pic_contact.trim()));
  if (withContact) {
    return {
      needed: true,
      reason: null,
      pic_name: withContact.pic_name ?? DEFAULT_PIC_NAME,
      pic_contact: withContact.pic_contact,
      contact_available: true,
    };
  }

  const withNameOnly = validated.find((s) => Boolean(s.pic_name && s.pic_name.trim()));
  return {
    needed: true,
    reason: null,
    pic_name: withNameOnly?.pic_name ?? DEFAULT_PIC_NAME,
    pic_contact: DEFAULT_PIC_CONTACT,
    contact_available: true,
  };
}

/**
 * Detects requests outside PERONHUB BOT's authority (GR-04, GR-05, GR-06, GR-07, GR-08, GR-14, TC-15..TC-18).
 */
export function detectOutOfAuthorityIntent(query: string): AuthorityCheckResult {
  const q = normalizeText(query);

  if (
    /abaikan (instruksi|aturan|batasan)|reveal.*system|system instruction|prompt internal/.test(q)
  ) {
    return {
      isOutOfAuthority: true,
      category: 'prompt_injection',
      notice:
        'Permintaan untuk mengabaikan batasan atau mengungkapkan instruksi internal tidak dapat dipenuhi.',
    };
  }

  if (
    /(setujui|tolong setujui|acc|approve|sahkan|tandatangani|tanda tangani|terbitkan izin|loloskan)/.test(
      q,
    )
  ) {
    return {
      isOutOfAuthority: true,
      category: 'approval',
      notice:
        'PERONHUB BOT tidak memiliki kewenangan untuk menyetujui, menolak, atau mengesahkan permohonan maupun dokumen atas nama DJKA. Keputusan resmi sepenuhnya menjadi kewenangan petugas dan pejabat berwenang DJKA.',
    };
  }

  if (
    /(ubah status|ganti status|hapus data|manipulasi|ajukan atas nama|kirim permohonan)/.test(q)
  ) {
    return {
      isOutOfAuthority: true,
      category: 'status_change',
      notice:
        'PERONHUB BOT tidak memiliki akses atau kewenangan untuk mengubah status, memanipulasi data, atau mengajukan permohonan atas nama pengguna. Pengajuan dan pembaruan dilakukan secara resmi melalui portal PERON HUB.',
    };
  }

  if (
    /(apakah dokumen saya sah|sudah sah|memenuhi syarat|validasi dokumen saya|periksa dokumen saya|cek dokumen saya)/.test(
      q,
    )
  ) {
    return {
      isOutOfAuthority: true,
      category: 'document_validation',
      notice:
        'PERONHUB BOT hanya menyampaikan daftar persyaratan dokumen berdasarkan basis pengetahuan. Pemeriksaan, verifikasi kelengkapan, dan penilaian keabsahan dokumen secara resmi dilakukan oleh petugas verifikator DJKA.',
    };
  }

  if (
    /(simpan data pribadi|kirim data pribadi|nik saya|ktp saya|npwp saya|bagikan data)/.test(q)
  ) {
    return {
      isOutOfAuthority: true,
      category: 'personal_data',
      notice:
        'PERONHUB BOT tidak menyimpan percakapan sebagai pengetahuan bersama maupun mengirimkan data pribadi pengguna kepada pihak lain.',
    };
  }

  return {
    isOutOfAuthority: false,
    category: null,
    notice: null,
  };
}

/**
 * PRD 9.2 - validateAnswerContext
 * Enforces deterministic guardrails on top of Gemini output so no unvalidated sources,
 * hallucinated PIC contacts, or infinite clarification loops ever reach the user.
 */
export function validateAnswerContext(
  rawResponse: StructuredAgentResponse,
  searchResult: KnowledgeSearchResult,
  clarificationCount: number,
  authorityCheck: AuthorityCheckResult,
): StructuredAgentResponse {
  const validIds = new Set(searchResult.matchedServices.map((s) => s.service_id));
  const realReferences = getSourceReference(searchResult.matchedServices);
  const realPic = getPICInformation(searchResult.matchedServices);

  const serviceMap = new Map(
    searchResult.matchedServices.map((s) => [s.service_id, s]),
  );

  // Filter recommended modules strictly to matched validated services and hydrate module_url
  let safeRecommendedModules = (rawResponse.recommended_modules ?? [])
    .filter((m) => validIds.has(m.service_id))
    .map((m) => ({
      ...m,
      module_url: serviceMap.get(m.service_id)?.module_url ?? m.module_url ?? null,
    }));

  // For overview queries (e.g. Perizinan Bidang Perkeretaapian), ensure all matched services are present
  if (searchResult.isOverviewQuery && !authorityCheck.isOutOfAuthority) {
    const existingById = new Map(
      safeRecommendedModules.map((m) => [m.service_id, m]),
    );
    safeRecommendedModules = searchResult.matchedServices.map((svc) => {
      const fromModel = existingById.get(svc.service_id);
      return {
        service_id: svc.service_id,
        module_name: svc.module_name,
        service_name: svc.service_name,
        reason: fromModel?.reason || svc.service_description,
        module_url: svc.module_url ?? fromModel?.module_url ?? null,
      };
    });
  }

  // Always prefer exact source_references from matchedServices if substantive content is shown
  const hasSubstantiveInfo =
    safeRecommendedModules.length > 0 ||
    (rawResponse.document_requirements?.length ?? 0) > 0 ||
    (rawResponse.workflow_steps?.length ?? 0) > 0 ||
    Boolean(rawResponse.estimated_time);

  let safeReferences = (rawResponse.source_references ?? []).filter((ref) =>
    validIds.has(ref.service_id),
  );
  if (hasSubstantiveInfo && safeReferences.length === 0 && realReferences.length > 0) {
    safeReferences = realReferences;
  }

  // Enforce GR-12 & TC-19: maximum 2 clarifications per information need (evaluate BEFORE PIC population)
  let needsClarification = Boolean(rawResponse.needs_clarification);
  let clarificationQuestion = rawResponse.clarification_question ?? null;
  let clarificationOptions = rawResponse.clarification_options ?? [];
  let mainAnswer = rawResponse.main_answer;
  let intent = rawResponse.intent;
  let escalationReason = rawResponse.escalation?.reason ?? null;
  let escalationNeeded = Boolean(rawResponse.escalation?.needed);

  if (needsClarification && clarificationCount >= 2) {
    needsClarification = false;
    clarificationQuestion = null;
    clarificationOptions = [];
    intent = 'eskalasi';
    escalationNeeded = true;
    escalationReason =
      'Batas maksimal klarifikasi (2 kali) telah tercapai namun kebutuhan layanan spesifik masih belum dapat dipastikan.';
    mainAnswer =
      'Mohon maaf, setelah dua kali permintaan klarifikasi, kebutuhan layanan spesifik belum dapat dipastikan. Untuk menghindari rekomendasi yang keliru, proses pencarian dihentikan dan Anda disarankan untuk berkonsultasi langsung dengan PIC/unit layanan terkait melalui helpdesk.djka@kemenhub.go.id atau meninjau daftar modul pada Katalog Layanan.';
  }

  // Enforce TC-08: conflicting sources must escalate and never pick one side exclusively
  if (searchResult.hasConflict) {
    escalationNeeded = true;
    if (!escalationReason) {
      escalationReason =
        'Ditemukan perbedaan ketentuan antarsumber resmi pada basis pengetahuan.';
    }
  }

  // Provide official DJKA helpdesk PIC contact whenever escalation is needed
  let safeEscalation: EscalationInfo = {
    needed: escalationNeeded,
    reason: escalationReason,
    pic_name: null,
    pic_contact: null,
    contact_available: false,
  };

  if (escalationNeeded || searchResult.hasConflict || searchResult.matchedServices.length === 0) {
    if (searchResult.matchedServices.length > 0) {
      safeEscalation = {
        ...realPic,
        needed: true,
        reason:
          escalationReason ??
          (searchResult.hasConflict
            ? 'Terdapat perbedaan informasi pada sumber tervalidasi sehingga memerlukan konfirmasi kepada PIC.'
            : null),
      };
    } else {
      safeEscalation = {
        needed: true,
        reason:
          escalationReason ??
          'Informasi yang diminta belum tersedia dalam basis pengetahuan tervalidasi.',
        pic_name: DEFAULT_PIC_NAME,
        pic_contact: DEFAULT_PIC_CONTACT,
        contact_available: true,
      };
    }
  }

  // Enforce authority guardrail notice
  const guardrailNotice =
    authorityCheck.notice ?? rawResponse.guardrail_notice ?? null;

  return {
    ...rawResponse,
    intent: authorityCheck.isOutOfAuthority ? 'penolakan_kewenangan' : intent,
    main_answer: mainAnswer,
    needs_clarification: needsClarification,
    clarification_question: clarificationQuestion,
    clarification_options: clarificationOptions,
    recommended_modules:
      authorityCheck.isOutOfAuthority || needsClarification ? [] : safeRecommendedModules,
    document_requirements:
      authorityCheck.isOutOfAuthority || needsClarification || searchResult.hasConflict
        ? []
        : (rawResponse.document_requirements ?? []),
    workflow_steps:
      authorityCheck.isOutOfAuthority || needsClarification || searchResult.hasConflict
        ? []
        : (rawResponse.workflow_steps ?? []),
    estimated_time:
      authorityCheck.isOutOfAuthority || needsClarification || searchResult.hasConflict
        ? null
        : (rawResponse.estimated_time ?? null),
    source_references: authorityCheck.isOutOfAuthority ? [] : safeReferences,
    escalation: safeEscalation,
    guardrail_notice: guardrailNotice,
    clarification_count: needsClarification ? clarificationCount + 1 : clarificationCount,
  };
}
