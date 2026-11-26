import { Check, ShieldAlert, XCircle } from 'lucide-react';

const IN_SCOPE_CAPABILITIES = [
  'Pencarian dan rekomendasi modul layanan PERON HUB berdasarkan kebutuhan pengguna (MVP-01).',
  'Informasi persyaratan dokumen sesuai basis pengetahuan yang telah divalidasi (MVP-02).',
  'Panduan tahapan alur dan estimasi waktu penyelesaian layanan apabila tersedia (MVP-03).',
  'Penyajian referensi sumber yang dapat ditelusuri untuk setiap jawaban substantif (MVP-04).',
  'Permintaan klarifikasi maksimal 2 kali untuk pertanyaan ambigu dan eskalasi ke PIC resmi (MVP-05).',
];

const OUT_OF_SCOPE_RULES = [
  'Tidak memeriksa, memvalidasi, atau menyatakan keabsahan dokumen pengguna secara resmi.',
  'Tidak menyetujui, menolak, menerbitkan izin, atau mengambil keputusan administratif atas nama DJKA.',
  'Tidak mengubah, menghapus, atau memanipulasi status maupun data permohonan layanan.',
  'Tidak menyimpan percakapan sebagai pengetahuan bersama atau mengirim data pribadi ke pihak luar.',
  'Tidak menggunakan sumber berstatus Belum Tervalidasi atau mengarang persyaratan, waktu, maupun kontak PIC.',
];

export function GuardrailsView() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2C59]">
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          <span>Tingkat Otonomi Agen: Menyarankan (Advisory)</span>
        </div>
        <h1 className="font-display text-xl font-bold text-slate-900">
          Ruang Lingkup &amp; Batasan Kewenangan PERONHUB BOT
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          PERONHUB BOT dirancang sebagai asisten informasi dan rekomendasi berbasis sumber resmi yang telah divalidasi. Keputusan administratif dan pemeriksaan dokumen tetap menjadi kewenangan penuh petugas verifikator serta pejabat berwenang DJKA.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            Kemampuan Prioritas MVP
          </h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {IN_SCOPE_CAPABILITIES.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            Batasan &amp; Guardrails (GR-01 s.d. GR-15)
          </h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {OUT_OF_SCOPE_RULES.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
