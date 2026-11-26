import { ArrowLeft, ExternalLink, Info, Mail, MessageSquarePlus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DEFAULT_PIC_CONTACT } from '../data/knowledgeBase.ts';
import type { KnowledgeServiceRecord } from '../types/peronhub.ts';

interface CatalogPanelProps {
  services: KnowledgeServiceRecord[];
  selectedServiceId: string | null;
  onSelectService: (serviceId: string | null) => void;
  onAskAboutService: (service: KnowledgeServiceRecord) => void;
}

export function CatalogPanel({
  services,
  selectedServiceId,
  onSelectService,
  onAskAboutService,
}: CatalogPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const catalogServices = useMemo(
    () => services.filter((item) => item.in_catalog !== false),
    [services],
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return catalogServices;
    return catalogServices.filter((item) => {
      const haystack = [
        item.service_id,
        item.module_name,
        item.service_name,
        item.service_description,
        item.kbli ?? '',
        item.legal_basis ?? '',
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [catalogServices, searchQuery]);

  const selectedService = useMemo(
    () => services.find((s) => s.service_id === selectedServiceId) ?? null,
    [services, selectedServiceId],
  );

  return (
    <section
      aria-label="Katalog Layanan PERON HUB"
      className="flex flex-col rounded-2xl border border-slate-200 bg-white"
    >
      {/* Top Catalog Header & Search */}
      <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-lg font-bold tracking-tight text-[#0F2C59] sm:text-xl">
              Katalog Layanan PERON HUB
            </h1>
            <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
              {filteredServices.length} layanan
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            Pilih layanan perkeretaapian untuk melihat deskripsi, persyaratan dokumen, ketentuan verifikasi, dan estimasi waktu sesuai peraturan.
          </p>
        </div>

        {!selectedService && (
          <div className="relative w-full sm:w-80 shrink-0">
            <label htmlFor="catalog-search" className="sr-only">
              Cari layanan atau kata kunci
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari layanan, KBLI, atau kata kunci..."
              className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0F2C59] focus:outline-none focus:ring-2 focus:ring-[#0F2C59]/15 sm:text-sm"
            />
          </div>
        )}
      </div>

      {/* Selected Service Detail or Responsive Grid */}
      <div className="p-4 sm:p-6">
        {selectedService ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <button
                type="button"
                onClick={() => onSelectService(null)}
                className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#0F2C59] hover:underline cursor-pointer sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Kembali ke katalog layanan</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {selectedService.module_url && (
                  <a
                    href={selectedService.module_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-[#0F2C59] bg-white px-4 py-2 text-xs font-semibold text-[#0F2C59] transition-colors hover:bg-blue-50 whitespace-nowrap shrink-0"
                  >
                    <span>
                      {selectedService.service_id === 'PH-09'
                        ? 'Akses Layanan Sertifikasi'
                        : 'Akses Layanan di PERON HUB'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onAskAboutService(selectedService)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#0F2C59] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tanyakan Layanan Ini di Percakapan</span>
                </button>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
              {/* Left Column: Core Identity, Requirements & Workflow */}
              <div className="space-y-6">
                <div className="space-y-2 border-b border-slate-100 pb-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      {selectedService.service_id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#0F2C59]">
                      {selectedService.module_name}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedService.audience}</span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                    {selectedService.service_name}
                  </h2>

                  {selectedService.kbli && (
                    <p className="font-mono text-xs text-slate-600">
                      KBLI: {selectedService.kbli}
                    </p>
                  )}

                  <p className="pt-1 text-sm leading-relaxed text-slate-700">
                    {selectedService.service_description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Persyaratan Dokumen
                  </h3>
                  {selectedService.requirements.length > 0 ? (
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                      {selectedService.requirements.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                      <span>
                        Rincian persyaratan dokumen untuk layanan ini belum tercantum dalam lampiran dokumen peraturan yang tersedia.
                      </span>
                    </div>
                  )}
                </div>

                {selectedService.workflow.length > 0 && (
                  <div className="space-y-2.5 border-t border-slate-100 pt-5">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Ketentuan Verifikasi &amp; Alur
                    </h3>
                    <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                      {selectedService.workflow.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>

              {/* Right Column: Regulatory Metadata, Obligations, Notes */}
              <div className="space-y-5">
                <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs sm:text-sm">
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Ringkasan Ketentuan
                  </h3>
                  <div className="space-y-2 text-xs leading-relaxed">
                    <p>
                      <span className="font-semibold text-slate-800">
                        Estimasi Waktu Proses:
                      </span>{' '}
                      <span className="text-slate-700">
                        {selectedService.estimated_time ??
                          'Belum tercantum dalam dokumen peraturan terlampir'}
                      </span>
                    </p>
                    {selectedService.legal_basis && (
                      <p>
                        <span className="font-semibold text-slate-800">
                          Dasar Peraturan:
                        </span>{' '}
                        <span className="text-slate-700">{selectedService.legal_basis}</span>
                      </p>
                    )}
                    <p>
                      <span className="font-semibold text-slate-800">Sumber:</span>{' '}
                      <span className="text-slate-700">{selectedService.source_document}</span>
                    </p>
                    <p className="flex flex-wrap items-center gap-1.5 pt-1">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#0F2C59]" aria-hidden="true" />
                      <span className="font-semibold text-slate-800">Kontak PIC / Helpdesk:</span>{' '}
                      <a
                        href={`mailto:${selectedService.pic_contact ?? DEFAULT_PIC_CONTACT}`}
                        className="font-medium text-[#0F2C59] underline underline-offset-2 hover:text-blue-800"
                      >
                        {selectedService.pic_contact ?? DEFAULT_PIC_CONTACT}
                      </a>
                    </p>
                  </div>

                  {selectedService.module_url && (
                    <div className="space-y-2 border-t border-slate-200 pt-3">
                      <p className="text-xs font-semibold text-slate-900">
                        {selectedService.service_id === 'PH-09'
                          ? 'Portal Pengajuan Sertifikasi Awak Sarana'
                          : 'Portal Pengajuan Perizinan PERON HUB'}
                      </p>
                      <p className="break-all font-mono text-[11px] text-slate-600">
                        {selectedService.module_url}
                      </p>
                      <a
                        href={selectedService.module_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F2C59] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900"
                      >
                        <span>
                          {selectedService.service_id === 'PH-09'
                            ? 'Buka Portal Sertifikasi DJKA'
                            : 'Buka Portal Perizinan PERON HUB'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>

                {selectedService.obligations && selectedService.obligations.length > 0 && (
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Ketentuan Kewajiban
                    </h3>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700">
                      {selectedService.obligations.map((ob, i) => (
                        <li key={i}>{ob}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedService.additional_info &&
                  selectedService.additional_info.length > 0 && (
                    <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-xs text-slate-700">
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        Informasi Tambahan
                      </h3>
                      <ul className="list-disc space-y-1.5 pl-4 leading-relaxed">
                        {selectedService.additional_info.map((info, i) => (
                          <li key={i}>{info}</li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </div>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="space-y-2 py-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              Tidak ada layanan yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-[#0F2C59] hover:underline cursor-pointer"
            >
              Reset pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredServices.map((service) => (
              <article
                key={service.service_id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#0F2C59]"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      {service.service_id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{service.module_name}</span>
                  </div>

                  <h2 className="font-display text-base font-bold leading-snug text-slate-900">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.service_id)}
                      className="text-left transition-colors hover:text-[#0F2C59] cursor-pointer"
                    >
                      {service.service_name}
                    </button>
                  </h2>

                  <p className="text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {service.service_description}
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                  <p className="text-[11px] text-slate-500 truncate">
                    {service.estimated_time
                      ? service.estimated_time.split('.')[0]
                      : 'Rincian belum tersedia di lampiran'}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.service_id)}
                      className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2C59] hover:text-[#0F2C59] whitespace-nowrap cursor-pointer"
                    >
                      Detail
                    </button>
                    <button
                      type="button"
                      onClick={() => onAskAboutService(service)}
                      className="min-h-[38px] rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#0F2C59] transition-colors hover:bg-[#0F2C59] hover:text-white whitespace-nowrap cursor-pointer"
                    >
                      Tanyakan
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
