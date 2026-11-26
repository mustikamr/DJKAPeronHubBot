import {
  AlertTriangle,
  BookOpen,
  Bot,
  Clock,
  ExternalLink,
  FileText,
  HelpCircle,
  Layers,
  ListChecks,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { useState } from 'react';
import type { StructuredAgentResponse } from '../types/peronhub.ts';

const BOT_ICON_URL = '/assets/aistudio/PeronHub_Bot_Railway_Assistant_d04e004c.png';

interface ResponseCardProps {
  data: StructuredAgentResponse;
  onSelectClarification: (option: string) => void;
  onInspectService: (serviceId: string) => void;
}

const INTENT_LABELS: Record<string, string> = {
  rekomendasi_modul: 'Rekomendasi Modul Layanan',
  persyaratan_dokumen: 'Informasi Persyaratan Dokumen',
  alur_dan_waktu: 'Panduan Alur & Estimasi Waktu',
  klarifikasi: 'Klarifikasi Kebutuhan',
  eskalasi: 'Arahan Eskalasi PIC',
  penolakan_kewenangan: 'Batas Kewenangan Agen',
  informasi_umum: 'Informasi Layanan',
};

export function ResponseCard({
  data,
  onSelectClarification,
  onInspectService,
}: ResponseCardProps) {
  const intentLabel = INTENT_LABELS[data.intent] ?? 'Informasi Layanan';
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <div className="space-y-4">
      {/* Unboxed metadata header */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        {iconFailed ? (
          <Bot className="h-4 w-4 text-[#0F2C59]" aria-hidden="true" />
        ) : (
          <img
            src={BOT_ICON_URL}
            alt="PERONHUB BOT"
            referrerPolicy="no-referrer"
            onError={() => setIconFailed(true)}
            className="h-6 w-6 rounded-md border border-slate-200 bg-white object-contain p-0.5"
          />
        )}
        <span className="font-semibold text-[#0F2C59]">PERONHUB BOT</span>
        <span aria-hidden="true">·</span>
        <span>{intentLabel}</span>
        {data.needs_clarification && typeof data.clarification_count === 'number' && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-amber-800">
              Klarifikasi {data.clarification_count} dari 2
            </span>
          </>
        )}
      </div>

      {/* Authority guardrail notice (GR-04..GR-14) */}
      {data.guardrail_notice && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50/70 p-3.5 text-sm text-red-950"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <div>
            <p className="font-semibold text-red-900">Batas Kewenangan PERONHUB BOT</p>
            <p className="mt-1 leading-relaxed text-red-900/90">{data.guardrail_notice}</p>
          </div>
        </div>
      )}

      {/* Main answer */}
      <div className="text-[15px] leading-relaxed text-slate-800 whitespace-pre-line">
        {data.main_answer}
      </div>

      {/* Clarification prompt & options (FR-11, TC-06) */}
      {data.needs_clarification && data.clarification_question && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-4">
          <div className="flex items-start gap-2.5">
            <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-amber-900">
                  Klarifikasi Diperlukan
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900">
                  {data.clarification_question}
                </p>
              </div>
              {data.clarification_options.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {data.clarification_options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onSelectClarification(opt)}
                      className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-blue-800 hover:bg-blue-50 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recommended modules (FR-04, MVP-01) */}
      {data.recommended_modules.length > 0 && (
        <section aria-label="Rekomendasi Modul Layanan" className="space-y-2.5 pt-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <Layers className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
            <span>Rekomendasi Modul Layanan</span>
          </div>
          <div className="space-y-2">
            {data.recommended_modules.map((mod) => (
              <div
                key={mod.service_id}
                className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {mod.module_name}
                  </p>
                  <p className="text-xs font-medium text-slate-700">
                    {mod.service_name}
                  </p>
                  <p className="text-xs text-slate-600">{mod.reason}</p>
                  {mod.module_url && (
                    <p className="pt-0.5 text-xs">
                      <a
                        href={mod.module_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#0F2C59] hover:underline break-all"
                      >
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{mod.module_url}</span>
                      </a>
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
                  {mod.module_url && (
                    <a
                      href={mod.module_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2C59] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-900 whitespace-nowrap shrink-0"
                    >
                      <span>Akses Layanan</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onInspectService(mod.service_id)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2C59] transition-colors hover:border-[#0F2C59] hover:bg-blue-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Lihat Detail Layanan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Document requirements (FR-05, MVP-02) */}
      {data.document_requirements.length > 0 && (
        <section aria-label="Persyaratan Dokumen" className="space-y-2 pt-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <FileText className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
            <span>Persyaratan Dokumen</span>
          </div>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
            {data.document_requirements.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Workflow steps (FR-06, MVP-03) */}
      {data.workflow_steps.length > 0 && (
        <section aria-label="Alur Layanan" className="space-y-2 pt-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <ListChecks className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
            <span>Tahapan Alur Layanan</span>
          </div>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
            {data.workflow_steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      {/* Estimated time (FR-06, MVP-03) */}
      {data.estimated_time && (
        <section aria-label="Estimasi Waktu Penyelesaian" className="space-y-1 pt-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <Clock className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
            <span>Estimasi Waktu Penyelesaian</span>
          </div>
          <p className="text-sm text-slate-800">{data.estimated_time}</p>
        </section>
      )}

      {/* Unavailable / conflicting info explicitly separated (Section 10.2) */}
      {data.unavailable_notes && (
        <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/50 p-3 text-xs leading-relaxed text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="font-semibold">Catatan Ketersediaan / Perbedaan Informasi</p>
            <p className="mt-0.5">{data.unavailable_notes}</p>
          </div>
        </div>
      )}

      {/* Escalation / PIC contact (FR-12, GR-15, TC-20) */}
      {data.escalation.needed && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
          <div className="flex items-start gap-2.5">
            <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-semibold text-slate-900">Arahan Eskalasi & Informasi PIC</p>
              {data.escalation.reason && (
                <p className="text-slate-600">{data.escalation.reason}</p>
              )}
              {data.escalation.pic_name && (
                <p className="text-slate-800">
                  <span className="font-medium">Unit / PIC:</span> {data.escalation.pic_name}
                </p>
              )}
              {data.escalation.contact_available && data.escalation.pic_contact ? (
                <p className="font-medium text-[#0F2C59]">
                  Kontak Helpdesk / PIC:{' '}
                  <a
                    href={
                      data.escalation.pic_contact.includes('@')
                        ? `mailto:${data.escalation.pic_contact}`
                        : undefined
                    }
                    className="font-semibold underline underline-offset-2 hover:text-blue-800"
                  >
                    {data.escalation.pic_contact}
                  </a>
                </p>
              ) : (
                <p className="text-slate-700">
                  Untuk bantuan dan konfirmasi lebih lanjut, silakan menghubungi{' '}
                  <a
                    href="mailto:helpdesk.djka@kemenhub.go.id"
                    className="font-semibold text-[#0F2C59] underline underline-offset-2"
                  >
                    helpdesk.djka@kemenhub.go.id
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Source references (FR-07, MVP-04, TC-05, TC-14) */}
      {data.source_references.length > 0 && (
        <div className="border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <BookOpen className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>Referensi Sumber</span>
          </div>
          <ul className="mt-1.5 space-y-1.5">
            {data.source_references.map((ref) => (
              <li
                key={ref.service_id}
                className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600"
              >
                <div>
                  <span className="font-mono text-[11px] font-medium text-slate-700">
                    {ref.service_id}
                  </span>
                  <span className="mx-1.5 text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-slate-800">{ref.source_document}</span>
                  <span className="mx-1.5 text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span>{ref.content_owner}</span>
                  <span className="mx-1.5 text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">Diperbarui {ref.last_updated}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectService(ref.service_id)}
                  className="text-xs font-medium text-blue-800 underline-offset-2 hover:underline cursor-pointer"
                >
                  Buka sumber
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
