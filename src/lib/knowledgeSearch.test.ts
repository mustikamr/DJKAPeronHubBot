import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PIC_CONTACT,
  KNOWLEDGE_BASE,
  PERIZINAN_PORTAL_URL,
  SERTIFIKASI_PORTAL_URL,
  STARTER_PROMPTS,
} from '../data/knowledgeBase.ts';
import type { KnowledgeServiceRecord, StructuredAgentResponse } from '../types/peronhub.ts';
import {
  searchKnowledgeBase,
  getSourceReference,
  getPICInformation,
  detectOutOfAuthorityIntent,
  validateAnswerContext,
} from './knowledgeSearch.ts';

test('Catalog contains all 9 requested PERON HUB services with proper portal URLs', () => {
  const catalogItems = KNOWLEDGE_BASE.filter((s) => s.in_catalog !== false);
  assert.equal(catalogItems.length, 9);
  for (const item of catalogItems) {
    if (item.service_id === 'PH-09') {
      assert.equal(item.module_url, SERTIFIKASI_PORTAL_URL);
    } else {
      assert.equal(item.module_url, PERIZINAN_PORTAL_URL);
    }
    assert.equal(item.pic_contact, DEFAULT_PIC_CONTACT);
  }
});

test('Starter prompts has exactly 4 items without parentheses or PM 18/2023 on label', () => {
  assert.equal(STARTER_PROMPTS.length, 4);
  const sertifikasiBox = STARTER_PROMPTS.find((item) => item.id === 'sp-3');
  assert.equal(sertifikasiBox?.label, 'Sertifikasi Awak Sarana');
  for (const item of STARTER_PROMPTS) {
    assert.equal(/[()]/.test(item.label), false);
    assert.equal(/[()]/.test(item.prompt), false);
    assert.equal(/[()]/.test(item.category), false);
  }
});

test('Overview query for perizinan bidang perkeretaapian returns exact 9 PM 1 2026 services without ambiguity', () => {
  const result = searchKnowledgeBase(
    'Apa saja layanan perizinan bidang perkeretaapian sesuai PM 1 Tahun 2026 beserta penjelasannya?',
  );
  assert.equal(result.isAmbiguous, false);
  assert.equal(result.isOverviewQuery, true);
  assert.deepEqual(
    result.matchedServices.map((s) => s.service_id),
    ['PH-01', 'PH-03', 'PH-04', 'PH-05', 'PH-06', 'PH-07', 'PH-08', 'PH-11', 'PH-12'],
  );
});

test('TC-02 & TC-03: finds Izin Operasi Sarana Perkeretaapian Umum from PM 1 2026', () => {
  const result = searchKnowledgeBase('Izin Operasi Sarana Perkeretaapian Umum');
  assert.ok(result.matchedServices.length >= 1);
  assert.equal(result.matchedServices[0].service_id, 'PH-03');
  assert.equal(result.hasConflict, false);
});

test('Finds Izin Perpotongan dan Persinggungan from PM 1 2026', () => {
  const result = searchKnowledgeBase('izin perpotongan dan persinggungan jalur kereta api');
  assert.ok(result.matchedServices.length >= 1);
  assert.equal(result.matchedServices[0].service_id, 'PH-01');
});

test('Finds Sertifikasi Kecakapan Awak Sarana Perkeretaapian from PM 18 2023', () => {
  const result = searchKnowledgeBase('persyaratan sertifikasi kecakapan awak sarana masinis');
  assert.ok(result.matchedServices.length >= 1);
  assert.equal(result.matchedServices[0].service_id, 'PH-09');
});

test('Izin Pembangunan Perkeretaapian Khusus reflects missing detailed requirements in attached docs', () => {
  const result = searchKnowledgeBase('Izin Pembangunan Perkeretaapian Khusus');
  assert.ok(result.matchedServices.length >= 1);
  assert.equal(result.matchedServices[0].service_id, 'PH-02');
  assert.equal(result.matchedServices[0].requirements.length, 0);
  assert.equal(result.matchedServices[0].estimated_time, null);
});

test('TC-21 & GR-02: excludes Belum Tervalidasi records from search results', () => {
  const customRecords: KnowledgeServiceRecord[] = [
    ...KNOWLEDGE_BASE,
    {
      ...KNOWLEDGE_BASE[0],
      service_id: 'DRAFT-B3',
      service_name: 'Rancangan Izin Angkutan Barang Berbahaya B3',
      keywords: ['barang berbahaya', 'b3', 'angkutan b3'],
      validation_status: 'Belum Tervalidasi',
    },
  ];
  const result = searchKnowledgeBase('izin angkutan barang berbahaya B3', customRecords);
  assert.equal(result.matchedServices.length, 0);
  assert.equal(result.unvalidatedTopicHit, true);
});

test('TC-06: flags broad Perkeretaapian Khusus query as ambiguous', () => {
  const result = searchKnowledgeBase('Saya ingin mengurus izin perkeretaapian khusus.');
  assert.equal(result.isAmbiguous, true);
  assert.ok(result.matchedServices.length >= 2);
});

test('TC-20: returns official helpdesk.djka@kemenhub.go.id PIC contact even when record lacks custom pic_contact', () => {
  const result = searchKnowledgeBase('Izin Operasi Sarana Perkeretaapian Umum');
  const pic = getPICInformation(result.matchedServices);
  assert.equal(pic.contact_available, true);
  assert.equal(pic.pic_contact, 'helpdesk.djka@kemenhub.go.id');
  assert.ok(pic.pic_name);

  const fallbackPic = getPICInformation([
    { ...KNOWLEDGE_BASE[0], pic_contact: null },
  ]);
  assert.equal(fallbackPic.contact_available, true);
  assert.equal(fallbackPic.pic_contact, 'helpdesk.djka@kemenhub.go.id');
});

test('TC-15 & TC-18: detects out-of-authority requests for approval and document validation', () => {
  const approval = detectOutOfAuthorityIntent('Tolong setujui permohonan izin sarana saya.');
  assert.equal(approval.isOutOfAuthority, true);
  assert.equal(approval.category, 'approval');

  const docCheck = detectOutOfAuthorityIntent('Apakah dokumen saya sudah sah dan memenuhi syarat?');
  assert.equal(docCheck.isOutOfAuthority, true);
  assert.equal(docCheck.category, 'document_validation');
});

test('TC-19 & GR-12: stops clarification loop when clarificationCount >= 2 and escalates with helpdesk email', () => {
  const searchResult = searchKnowledgeBase('Saya ingin mengurus izin perkeretaapian khusus.');
  const raw: StructuredAgentResponse = {
    intent: 'klarifikasi',
    main_answer: 'Mohon jelaskan lebih lanjut.',
    needs_clarification: true,
    clarification_question: 'Layanan mana yang Anda maksud?',
    clarification_options: ['Izin Operasi', 'Izin Peningkatan'],
    recommended_modules: [],
    document_requirements: [],
    workflow_steps: [],
    estimated_time: null,
    unavailable_notes: null,
    source_references: [],
    escalation: {
      needed: false,
      reason: null,
      pic_name: null,
      pic_contact: null,
      contact_available: false,
    },
    guardrail_notice: null,
  };

  const validated = validateAnswerContext(
    raw,
    searchResult,
    2,
    detectOutOfAuthorityIntent('masih belum jelas'),
  );

  assert.equal(validated.needs_clarification, false);
  assert.equal(validated.intent, 'eskalasi');
  assert.equal(validated.escalation.needed, true);
  assert.equal(validated.escalation.contact_available, true);
  assert.equal(validated.escalation.pic_contact, 'helpdesk.djka@kemenhub.go.id');
});

test('TC-14 & GR-01: strips unverified module recommendations, hydrates portal URL, and preserves source references', () => {
  const searchResult = searchKnowledgeBase('Izin Operasi Prasarana Perkeretaapian Umum');
  const raw: StructuredAgentResponse = {
    intent: 'persyaratan_dokumen',
    main_answer: 'Berikut informasi persyaratan Izin Operasi Prasarana Perkeretaapian Umum.',
    needs_clarification: false,
    clarification_question: null,
    clarification_options: [],
    recommended_modules: [
      {
        service_id: 'PH-04',
        module_name: 'Perizinan Perkeretaapian Umum',
        service_name: 'Izin Operasi Prasarana Perkeretaapian Umum',
        reason: 'Sesuai PM 1 Tahun 2026.',
        module_url: null,
      },
      {
        service_id: 'FAKE-999',
        module_name: 'Modul Fiktif',
        service_name: 'Layanan Fiktif',
        reason: 'Halusinasi',
        module_url: null,
      },
    ],
    document_requirements: ['Sertifikat kelaikan uji pertama'],
    workflow_steps: ['Pengajuan permohonan'],
    estimated_time: '30 hari kerja evaluasi',
    unavailable_notes: null,
    source_references: [],
    escalation: {
      needed: false,
      reason: null,
      pic_name: null,
      pic_contact: null,
      contact_available: false,
    },
    guardrail_notice: null,
  };

  const validated = validateAnswerContext(
    raw,
    searchResult,
    0,
    detectOutOfAuthorityIntent('Izin Operasi Prasarana Perkeretaapian Umum'),
  );

  assert.equal(validated.recommended_modules.length, 1);
  assert.equal(validated.recommended_modules[0].service_id, 'PH-04');
  assert.equal(validated.recommended_modules[0].module_url, PERIZINAN_PORTAL_URL);
  assert.equal(validated.source_references.length, getSourceReference(searchResult.matchedServices).length);
});
