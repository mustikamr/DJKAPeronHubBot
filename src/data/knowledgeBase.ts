import type { KnowledgeServiceRecord, StarterPromptItem } from '../types/peronhub.ts';

export const KNOWLEDGE_NOTICE =
  'Basis Pengetahuan Peraturan PERON HUB — Informasi layanan bersumber dari PM 1 Tahun 2026 dan PM 18 Tahun 2023 yang dilampirkan. Untuk ketentuan di luar cakupan dokumen atau konfirmasi resmi permohonan, hubungi unit layanan DJKA terkait.';

export const DEFAULT_PIC_NAME = 'Helpdesk Direktorat Jenderal Perkeretaapian';
export const DEFAULT_PIC_CONTACT = 'helpdesk.djka@kemenhub.go.id';
export const PERIZINAN_PORTAL_URL = 'https://peronhub.kemenhub.go.id/perizinan/';
export const SERTIFIKASI_PORTAL_URL = 'https://sarana.djka.dephub.go.id/';

export const STARTER_PROMPTS: StarterPromptItem[] = [
  {
    id: 'sp-1',
    label: 'Izin Operasi Sarana Umum',
    category: 'Rekomendasi & Syarat',
    prompt:
      'Apa saja persyaratan dokumen dan estimasi waktu evaluasi untuk Izin Operasi Sarana Perkeretaapian Umum?',
  },
  {
    id: 'sp-2',
    label: 'Izin Perpotongan / Persinggungan',
    category: 'Syarat & Alur',
    prompt:
      'Bagaimana alur, persyaratan, dan jangka waktu Izin Perpotongan dan/atau Persinggungan jalur kereta api dengan bangunan lain?',
  },
  {
    id: 'sp-3',
    label: 'Sertifikasi Awak Sarana',
    category: 'Sertifikasi SDM',
    prompt:
      'Apa persyaratan pengajuan baru dan kenaikan tingkat muda untuk Sertifikasi Kecakapan Awak Sarana Perkeretaapian?',
  },
  {
    id: 'sp-4',
    label: 'Perizinan Bidang Perkeretaapian',
    category: 'Daftar Layanan',
    prompt:
      'Apa saja layanan perizinan bidang perkeretaapian sesuai PM 1 Tahun 2026 beserta penjelasannya?',
  },
];

export const KNOWLEDGE_BASE: KnowledgeServiceRecord[] = [
  {
    service_id: 'PH-01',
    module_name: 'Perizinan Perkeretaapian',
    service_name:
      'Izin Perpotongan dan/atau Persinggungan antara Jalur Kereta Api dengan Bangunan Lainnya',
    service_description:
      'Izin yang diberikan apabila terdapat pembangunan jalan, jalur Kereta Api, terusan, saluran air, dan/atau prasarana lain yang memerlukan perpotongan dan/atau persinggungan dengan jalur Kereta Api.',
    audience: 'Badan Usaha / Operator',
    kbli: 'Tidak dicantumkan pada dokumen sumber',
    keywords: [
      'perpotongan',
      'persinggungan',
      'jalur kereta api',
      'bangunan lain',
      'jalan',
      'terusan',
      'saluran air',
      'survei lapangan',
    ],
    requirements: [
      'Jenis perpotongan atau persinggungan yang akan digunakan.',
      'Jadwal pelaksanaan.',
      'Gambar lokasi.',
      'Gambar teknis.',
      'Sistem pengamanan yang digunakan.',
      'Metode kerja yang digunakan.',
    ],
    workflow: [
      'Pemohon/Badan Usaha mengajukan permohonan perpotongan dan/atau persinggungan kepada Direktur Jenderal Perkeretaapian.',
      'Direktur Jenderal Perkeretaapian melakukan evaluasi dan survei lapangan dalam waktu 30 (tiga puluh) hari kerja.',
      'Setelah dilakukan survei dan evaluasi, Direktur Jenderal Perkeretaapian menerbitkan izin atau penolakan izin paling lama 14 (empat belas) hari kerja.',
    ],
    estimated_time:
      'Evaluasi dan survei lapangan: 30 hari kerja; penerbitan izin atau penolakan: paling lama 14 hari kerja setelah survei dan evaluasi.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.2, Hlm. 488–490).',
    obligations: [
      'Memenuhi persyaratan teknis sesuai peraturan perundang-undangan serta wajib menjamin keselamatan dan kelancaran operasional kereta api pada saat pra konstruksi, konstruksi, dan pasca konstruksi.',
      'Melaksanakan pekerjaan berpedoman pada gambar desain yang telah disetujui Direktur Jenderal Perkeretaapian.',
      'Dikerjakan oleh SDM berkualifikasi di bidang perkeretaapian serta menyampaikan laporan triwulan kemajuan pekerjaan kepada Direktur Jenderal Perkeretaapian.',
      'Memberi patok/tanda atau logo yang menunjukkan identitas pemegang izin.',
      'Melakukan pemeliharaan dan/atau perawatan berkala selama pekerjaan dan melaporkan hasilnya kepada Direktur Jenderal Perkeretaapian.',
      'Memenuhi perizinan di bidang lingkungan hidup, izin prinsip dari penyelenggara prasarana perkeretaapian, dan analisis mengenai dampak lalu lintas jalan untuk perlintasan dan operasi Kereta Api.',
    ],
    additional_info: [
      'Catatan dokumen sumber: Pada kewajiban butir 3 tertulis "SOM" pada hasil OCR (kemungkinan merujuk "SDM").',
    ],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian (Direktur Jenderal Perkeretaapian)',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 488–490)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-02',
    module_name: 'Perizinan Perkeretaapian Khusus',
    service_name: 'Izin Pembangunan Perkeretaapian Khusus',
    service_description:
      'Layanan perizinan pada PERON HUB bagi Badan Usaha yang akan membangun prasarana/sarana perkeretaapian khusus guna menunjang kegiatan pokok badan usaha (dirujuk pada PM 1 Tahun 2026 sebagai prasyarat sebelum Izin Operasi Perkeretaapian Khusus).',
    audience: 'Badan Usaha / Operator',
    kbli: '49442 Angkutan Jalan Rel Wisata; 49450 Angkutan Jalan Rel Lainnya',
    keywords: [
      'izin pembangunan',
      'pembangunan perkeretaapian khusus',
      'perkeretaapian khusus',
      'persetujuan prinsip pembangunan',
    ],
    requirements: [],
    workflow: [],
    estimated_time: null,
    legal_basis:
      'Dirujuk pada PM 1 Tahun 2026 (Bagian 1.2 butir 6 tentang surat persetujuan prinsip pembangunan dan Bagian 4.1 tentang prasyarat Izin Operasi Perkeretaapian Khusus); standar rincian bab tersendiri belum tersedia dalam lampiran.',
    obligations: [],
    additional_info: [
      'Rincian daftar persyaratan dokumen, tahapan verifikasi, dan jangka waktu proses khusus untuk Izin Pembangunan Perkeretaapian Khusus tidak tercantum dalam berkas lampiran PM 1 Tahun 2026 maupun PM 18 Tahun 2023.',
      'Pada PM 1 Tahun 2026, Izin Pembangunan Perkeretaapian Khusus hanya disebut sebagai prasyarat sebelum mengajukan Izin Operasi Perkeretaapian Khusus.',
    ],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 (Rujukan Bagian 1.2 & Bagian 4.1 — Rincian standar izin pembangunan belum tercantum)',
    effective_date: null,
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-03',
    module_name: 'Perizinan Perkeretaapian Umum',
    service_name: 'Izin Operasi Sarana Perkeretaapian Umum',
    service_description:
      'Diterbitkan sebagai persyaratan bagi Badan Usaha yang telah mendapatkan perizinan berusaha penyelenggaraan sarana perkeretaapian umum untuk mengoperasikan sarana perkeretaapian umum.',
    audience: 'Badan Usaha / Operator',
    kbli: '49110 Angkutan Jalan Rel untuk Penumpang; 49120 Angkutan Jalan Rel untuk Barang; 49441 Angkutan Jalan Rel Perkotaan',
    keywords: [
      'izin operasi sarana',
      'sarana perkeretaapian umum',
      'penumpang',
      'barang',
      'perkotaan',
      '49110',
      '49120',
      '49441',
      'studi kelayakan',
      'rangkaian kereta',
    ],
    requirements: [
      'Memiliki studi kelayakan, paling sedikit memuat analisis mengenai: 1) sosial ekonomi masyarakat; 2) angkutan; 3) perkiraan biaya pengadaan sarana perkeretaapian; dan 4) kelayakan teknik, ekonomi, dan finansial.',
      'Memiliki paling sedikit 2 (dua) rangkaian Kereta Api dan menyediakan paling sedikit 1 (satu) rangkaian kereta api cadangan sesuai Spesifikasi Teknis Sarana Perkeretaapian dan/atau beberapa rangkaian sesuai kebutuhan lintas pelayanan.',
      'Sarana Perkeretaapian yang akan dioperasikan telah lulus Uji Pertama atau Uji Berkala yang dinyatakan dengan sertifikat uji.',
      'Tersedianya awak Sarana Perkeretaapian yang memiliki Sertifikat Kecakapan, serta tenaga perawatan dan tenaga pemeriksa sarana perkeretaapian yang memiliki Sertifikat Keahlian.',
      'Menyusun sistem dan prosedur pengoperasian, pemeriksaan, dan perawatan Sarana Perkeretaapian yang telah ditetapkan/disetujui oleh Direktur Jenderal Perkeretaapian.',
      'Menyediakan fasilitas perawatan Sarana Perkeretaapian.',
      'Lintas pelayanan telah ditetapkan oleh Menteri, Gubernur, atau Bupati/wali kota sesuai kewenangannya.',
      'Membuat dan melaksanakan Sistem Manajemen Keselamatan Perkeretaapian (mengacu pada Peraturan Menteri Perhubungan mengenai Sistem Manajemen Keselamatan Perkeretaapian).',
    ],
    workflow: [
      'Badan Usaha mengajukan permohonan Izin Operasi Sarana Perkeretaapian Umum disertai kelengkapan dokumen persyaratan.',
      'Menteri, Gubernur, atau Bupati/wali kota sesuai kewenangannya melakukan evaluasi paling lama 30 (tiga puluh) hari kerja setelah permohonan diterima secara lengkap.',
      'Apabila memenuhi persyaratan, pejabat berwenang menerbitkan izin operasi sarana perkeretaapian; apabila tidak memenuhi persyaratan, permohonan ditolak dan dikembalikan disertai alasan penolakan.',
    ],
    estimated_time:
      'Evaluasi paling lama 30 (tiga puluh) hari kerja setelah permohonan diterima secara lengkap.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.6, Hlm. 500–502).',
    obligations: [
      'Mematuhi peraturan perundang-undangan di bidang perkeretaapian dan bidang pelestarian fungsi lingkungan hidup.',
      'Mengoperasikan sarana perkeretaapian yang telah dinyatakan laik operasi (dibuktikan dengan sertifikat uji).',
      'Bertanggung jawab atas pengoperasian serta melakukan pemeriksaan dan perawatan sarana perkeretaapian.',
      'Melaporkan kegiatan operasional secara berkala kepada Menteri Perhubungan melalui Direktur Jenderal Perkeretaapian.',
      'Mendapat persetujuan Direktur Jenderal Perkeretaapian jika menambah/mengurangi frekuensi perjalanan pada lintas yang sama atau menambah pengoperasian pada lintas pelayanan berbeda.',
    ],
    additional_info: [
      'Catatan: Standar dan Pedoman Sistem Manajemen Keselamatan Perkeretaapian mengacu pada Peraturan Menteri Perhubungan mengenai Sistem Manajemen Keselamatan Perkeretaapian.',
    ],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 500–502)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-04',
    module_name: 'Perizinan Perkeretaapian Umum',
    service_name: 'Izin Operasi Prasarana Perkeretaapian Umum',
    service_description:
      'Diterbitkan sebagai persyaratan bagi Badan Usaha yang telah mendapatkan izin pembangunan penyelenggaraan prasarana perkeretaapian umum untuk mengoperasikan prasarana perkeretaapian yang telah dibangun.',
    audience: 'Badan Usaha / Operator',
    kbli: '49110 Angkutan Jalan Rel untuk Penumpang',
    keywords: [
      'izin operasi prasarana',
      'prasarana perkeretaapian umum',
      'jalur kereta',
      'stasiun',
      'fasilitas operasi',
      '49110',
    ],
    requirements: [
      'Prasarana Perkeretaapian yang telah dibangun telah sesuai dengan persyaratan kelaikan teknis dan operasional Prasarana Perkeretaapian dan telah lulus uji pertama yang dibuktikan dengan sertifikat kelaikan.',
      'Menyusun sistem dan prosedur pengoperasian dan perawatan Prasarana Perkeretaapian dan disahkan oleh Direktur Jenderal.',
      'Tersedianya tenaga perawatan Prasarana Perkeretaapian, tenaga pemeriksa Prasarana Perkeretaapian, dan petugas pengoperasian Prasarana Perkeretaapian yang dibuktikan dengan sertifikat serta memenuhi kebutuhan pengoperasian.',
      'Menyediakan peralatan untuk perawatan Prasarana Perkeretaapian.',
      'Membuat dan melaksanakan Sistem Manajemen Keselamatan Perkeretaapian (mengacu pada Peraturan Menteri Perhubungan mengenai Sistem Manajemen Keselamatan Perkeretaapian).',
    ],
    workflow: [
      'Badan Usaha mengajukan permohonan Izin Operasi Prasarana Perkeretaapian Umum sesuai kewenangan (Menteri melalui Dirjen, Gubernur, atau Bupati/wali kota).',
      'Untuk jaringan lintas batas kab/kota dalam satu provinsi, Gubernur wajib memperoleh persetujuan Menteri (evaluasi Dirjen paling lama 14 hari kerja, penyampaian persetujuan paling lama 14 hari kerja).',
      'Untuk jaringan dalam wilayah kab/kota, Bupati/wali kota wajib memperoleh rekomendasi persetujuan Gubernur lalu persetujuan Menteri (evaluasi Dirjen paling lama 20 hari kerja).',
      'Evaluasi dokumen persyaratan dilakukan paling lama 30 (tiga puluh) hari kerja; apabila memenuhi syarat, izin operasi prasarana perkeretaapian umum diterbitkan dalam waktu 14 (empat belas) hari kerja.',
    ],
    estimated_time:
      'Evaluasi paling lama 30 hari kerja; jangka waktu penerbitan 14 hari kerja. (Lintas kab/kota dalam 1 provinsi: evaluasi Menteri 14 hari kerja dan penyampaian persetujuan 14 hari kerja; dalam kab/kota: evaluasi Menteri 20 hari kerja).',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.5, Hlm. 497–499).',
    obligations: [
      'Mengoperasikan prasarana perkeretaapian dan bertanggung jawab atas pengoperasiannya.',
      'Menaati peraturan perundang-undangan di bidang perkeretaapian, pelestarian fungsi lingkungan hidup, dan ketentuan terkait lainnya.',
      'Melaporkan kegiatan operasional prasarana perkeretaapian secara berkala setiap 1 (satu) tahun sekali kepada pemberi izin.',
      'Mendapatkan persetujuan menteri apabila melaksanakan pembangunan prasarana/fasilitas lain yang bersinggungan atau berpotongan dengan prasarana perkeretaapian.',
    ],
    additional_info: [],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 497–499)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-05',
    module_name: 'Perizinan Perkeretaapian Khusus',
    service_name: 'Izin Operasi Perkeretaapian Khusus',
    service_description:
      'Diterbitkan sebagai persyaratan bagi Badan Usaha yang telah mendapatkan izin pembangunan perkeretaapian khusus untuk mengoperasikan prasarana dan sarana perkeretaapian khusus guna menunjang kegiatan pokok Badan Usaha dimaksud.',
    audience: 'Badan Usaha / Operator',
    kbli: '49442 Angkutan Jalan Rel Wisata; 49450 Angkutan Jalan Rel Lainnya',
    keywords: [
      'izin operasi perkeretaapian khusus',
      'operasi khusus',
      'wisata',
      '49442',
      '49450',
      'penyelenggara perkeretaapian khusus',
    ],
    requirements: [
      'Pembangunan prasarana dan pengadaan sarana Perkeretaapian Khusus telah dilaksanakan sesuai dengan persyaratan kelaikan dan telah lulus uji pertama.',
      'Menyusun sistem dan prosedur pengoperasian, pemeriksaan, dan perawatan prasarana dan sarana Perkeretaapian Khusus.',
      'Tersedianya petugas pengoperasian Prasarana Perkeretaapian, awak Sarana Perkeretaapian, tenaga perawatan, serta tenaga pemeriksa prasarana dan sarana Perkeretaapian Khusus yang memiliki sertifikat kompetensi.',
      'Menyediakan fasilitas perawatan Sarana Perkeretaapian.',
      'Membuat dan melaksanakan Sistem Manajemen Keselamatan Perkeretaapian (mengacu pada Peraturan Menteri Perhubungan mengenai Sistem Manajemen Keselamatan Perkeretaapian).',
    ],
    workflow: [
      'Badan Usaha yang telah memperoleh izin pembangunan perkeretaapian khusus mengajukan permohonan izin operasi.',
      'Menteri melalui Direktur Jenderal Perkeretaapian, Gubernur, atau Bupati/wali kota sesuai kewenangannya mengevaluasi dokumen persyaratan.',
      'Untuk lintas kab/kota dalam satu provinsi, Gubernur wajib mendapat persetujuan Menteri (evaluasi paling lama 20 hari kerja sejak lengkap). Untuk dalam satu kab/kota, Bupati/wali kota memperoleh rekomendasi Gubernur dan persetujuan Menteri (evaluasi paling lama 20 hari kerja).',
      'Apabila memenuhi persyaratan sesuai peraturan perundang-undangan, izin operasi perkeretaapian khusus diterbitkan dalam jangka waktu 30 (tiga puluh) hari kerja.',
    ],
    estimated_time:
      'Penerbitan selama 30 (tiga puluh) hari kerja. Persetujuan Menteri atas permohonan Gubernur atau Bupati/wali kota paling lama 20 (dua puluh) hari kerja.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.4, Hlm. 494–496).',
    obligations: [
      'Menaati peraturan perundang-undangan di bidang perkeretaapian dan pelestarian fungsi lingkungan hidup.',
      'Bertanggung jawab atas pengoperasian perkeretaapian khusus.',
      'Melaporkan kegiatan operasional perkeretaapian khusus secara berkala kepada pemberi izin.',
    ],
    additional_info: [
      'Perkeretaapian Khusus hanya digunakan untuk menunjang kegiatan pokok badan usaha tertentu dan tidak digunakan untuk melayani masyarakat umum.',
    ],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 494–496)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-06',
    module_name: 'Perizinan Perkeretaapian Khusus',
    service_name: 'Interkoneksi Penyelenggaraan Perkeretaapian Khusus',
    service_description:
      'Izin Interkoneksi Penyelenggaraan Perkeretaapian Khusus diberikan kepada Badan Usaha penyelenggara perkeretaapian khusus dalam hal adanya penyambungan jalur Kereta Api khusus dengan jalur Kereta Api umum.',
    audience: 'Badan Usaha / Operator',
    kbli: 'Tidak dicantumkan pada dokumen sumber',
    keywords: [
      'interkoneksi',
      'penyambungan jalur',
      'jalur khusus',
      'jalur umum',
      'perjanjian interkoneksi',
    ],
    requirements: [
      'Gambar teknis interkoneksi/penyambungan jalur Kereta Api khusus dengan jalur kereta api umum.',
      'Data lapangan prasarana yang akan disambungkan.',
      'Jadwal pelaksanaan penyambungan jalur Kereta Api khusus dengan jalur Kereta Api umum.',
      'Metode kerja interkoneksi/penyambungan jalur Kereta Api khusus dengan jalur Kereta Api umum.',
      'Peta lokasi penyambungan jalur Kereta Api khusus dengan jalur kereta umum.',
      'Sistem dan prosedur pengoperasian, pemeriksaan, dan perawatan Prasarana Perkeretaapian atau Sarana Perkeretaapian.',
      'Sertifikat Uji Pertama atau Sertifikat Uji Berkala Prasarana Perkeretaapian.',
      'Data petugas pengoperasian Prasarana, tenaga perawatan, dan tenaga pemeriksa prasarana dari masing-masing pihak yang dibuktikan dengan Sertifikat Kecakapan.',
      'Perjanjian interkoneksi antara penyelenggara Perkeretaapian Khusus dengan penyelenggara Perkeretaapian Umum.',
      'Spesifikasi Teknis jalur dan fasilitas operasi perkeretaapian yang disahkan Direktur Jenderal Perkeretaapian (jalur KA, peralatan persinyalan, peralatan telekomunikasi, dan instalasi listrik yang akan disambungkan).',
      'Kajian mengenai kebutuhan interkoneksi berupa kelayakan ekonomis dan/atau finansial (efektivitas, efisiensi, pertumbuhan ekonomi, dan perkembangan sistem).',
    ],
    workflow: [
      'Badan Usaha penyelenggara perkeretaapian khusus mengajukan permohonan izin interkoneksi disertai dokumen persyaratan kepada Direktur Jenderal Perkeretaapian.',
      'Direktur Jenderal Perkeretaapian melakukan evaluasi terhadap dokumen persyaratan.',
      'Apabila hasil evaluasi memenuhi persyaratan sesuai peraturan perundang-undangan, Direktur Jenderal Perkeretaapian menerbitkan izin interkoneksi perkeretaapian khusus.',
    ],
    estimated_time:
      'Jangka waktu penerbitan selama 60 (enam puluh) hari kerja.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.3, Hlm. 491–493).',
    obligations: [
      'Sesuai Standar Interkoneksi Penyelenggaraan Perkeretaapian Khusus.',
    ],
    additional_info: [
      'Catatan dokumen sumber: Pada spesifikasi teknis butir 3 tertulis "perkeretaapian yang akan disambungkan" (tampak terpotong pada sumber), dan kalimat jangka waktu berakhir dengan frasa "60 (enam puluh) hari kerja dan Direktorat Prasarana".',
    ],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian (Direktorat Prasarana)',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 491–493)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-07',
    module_name: 'Perizinan Perkeretaapian Khusus',
    service_name: 'Pengalihan Izin Operasi Perkeretaapian Khusus',
    service_description:
      'Diberikan apabila Badan Usaha Penyelenggara Perkeretaapian Khusus ingin mengalihkan tanggung jawab dan kegiatan penyelenggaraan perkeretaapian khusus kepada Badan Usaha lain.',
    audience: 'Badan Usaha / Operator',
    kbli: '49442 Angkutan Jalan Rel Wisata; 49450 Angkutan Jalan Rel Lainnya',
    keywords: [
      'pengalihan izin',
      'pengalihan operasi',
      'kepemilikan perusahaan',
      'badan usaha penerima',
      '49442',
      '49450',
    ],
    requirements: [
      'Bukti pengalihan kepemilikan perusahaan.',
      'Sistem dan prosedur pengoperasian, pemeriksaan, dan perawatan prasarana dan sarana.',
      'Data lengkap prasarana yang akan dialihkan disertai dengan sertifikat uji kelaikan.',
      'Data sarana yang akan dialihkan disertai dengan sertifikat uji kelaikan.',
      'Data petugas pengoperasian prasarana, awak sarana, tenaga perawat, dan tenaga pemeriksa prasarana dan sarana dilengkapi sertifikat kecakapan/keahlian di perusahaan yang mengalihkan izin operasi.',
      'Tersedianya petugas pengoperasian prasarana, awak sarana, tenaga perawat, dan tenaga pemeriksa prasarana dan sarana dilengkapi sertifikat kecakapan/keahlian di perusahaan yang akan menerima pengalihan izin operasi.',
    ],
    workflow: [
      'Badan Usaha mengajukan permohonan pengalihan izin operasi perkeretaapian khusus dengan kelengkapan dokumen kedua belah pihak.',
      'Menteri melalui Direktur Jenderal Perkeretaapian melakukan evaluasi paling lama 30 (tiga puluh) hari kerja terhadap dokumen persyaratan.',
      'Untuk lintas kab/kota dalam satu provinsi, Gubernur mendapat persetujuan Menteri (evaluasi paling lama 20 hari kerja sejak lengkap). Untuk dalam satu kab/kota, Bupati/wali kota memperoleh rekomendasi Gubernur lalu persetujuan Menteri (evaluasi paling lama 20 hari kerja).',
      'Apabila memenuhi persyaratan sesuai peraturan perundang-undangan, pejabat berwenang menerbitkan surat keputusan pengalihan izin operasi.',
    ],
    estimated_time:
      'Evaluasi paling lama 30 (tiga puluh) hari kerja. Persetujuan Menteri atas permohonan Gubernur atau Bupati/wali kota paling lama 20 (dua puluh) hari kerja.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.7, Hlm. 503–505).',
    obligations: [
      'Menaati peraturan perundang-undangan di bidang perkeretaapian dan pelestarian fungsi lingkungan hidup.',
      'Bertanggung jawab atas pengoperasian perkeretaapian khusus.',
      'Melaporkan kegiatan operasional perkeretaapian khusus secara berkala kepada pemberi izin.',
    ],
    additional_info: [],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 503–505)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-08',
    module_name: 'Perizinan Perkeretaapian Khusus',
    service_name: 'Izin Peningkatan Perkeretaapian Khusus',
    service_description:
      'Diberikan kepada Badan Usaha sebagai persyaratan untuk melakukan peningkatan panjang jalur Kereta Api, kelas jalur Kereta Api, kelas stasiun Kereta Api, dan/atau fasilitas operasi Kereta Api, dan/atau menambah jumlah rangkaian Kereta Api khusus.',
    audience: 'Badan Usaha / Operator',
    kbli: '49442 Angkutan Jalan Rel Wisata; 49450 Angkutan Jalan Rel Lainnya',
    keywords: [
      'izin peningkatan',
      'peningkatan jalur',
      'kelas jalur',
      'kelas stasiun',
      'tambah rangkaian',
      '49442',
      '49450',
    ],
    requirements: [
      'Gambar teknis (denah, tapak, dan potongan tata letak jalur, stasiun, dan fasilitas operasi perkeretaapian khusus beserta koordinat dan skala gambar).',
      'Data lapangan.',
      'Rancang bangun berdasarkan perhitungan (perencanaan, perancangan, dan perhitungan teknis material dan komponen).',
      'Formulir data teknis izin peningkatan.',
      'Jadwal pelaksanaan dan metode pelaksanaan.',
      'Surat persetujuan prinsip pembangunan perkeretaapian khusus serta persyaratan yang harus diunggah oleh pelaku usaha.',
      'Spesifikasi teknis: sistem/komponen jalan, jembatan, terowongan, stasiun, persinyalan, telekomunikasi, instalasi listrik, serta komponen, konstruksi, ukuran, kinerja, dan gambar teknis sarana perkeretaapian khusus.',
      'Bukti telah membebaskan tanah paling sedikit 5% (lima persen) dari total tanah yang dibutuhkan.',
      'Khusus penambahan jumlah rangkaian kereta api khusus: (1) sistem dan prosedur pengoperasian, pemeriksaan, dan perawatan sarana; (2) sarana lulus uji pertama (sertifikat uji pertama); (3) tersedianya awak sarana, tenaga perawatan, dan tenaga pemeriksa bersertifikat kecakapan.',
    ],
    workflow: [
      'Badan Usaha mengajukan permohonan Izin Peningkatan Perkeretaapian Khusus (peningkatan jalur/kelas/fasilitas atau penambahan jumlah rangkaian).',
      'Untuk lintas kab/kota dalam 1 provinsi, Gubernur mendapat persetujuan Dirjen (evaluasi paling lama 60 hari kerja sejak dokumen lengkap). Untuk dalam kab/kota, Bupati/wali kota mendapat rekomendasi Gubernur dan persetujuan Dirjen (evaluasi paling lama 40 hari kerja).',
      'Direktur Jenderal Perkeretaapian, Gubernur, atau Bupati/wali kota sesuai kewenangannya mengevaluasi dokumen persyaratan.',
      'Apabila memenuhi persyaratan, izin peningkatan diterbitkan dalam jangka waktu 60 hari kerja (atau evaluasi paling lama 14 hari kerja khusus penambahan jumlah rangkaian kereta api).',
    ],
    estimated_time:
      'Penerbitan izin peningkatan: 60 hari kerja. Persetujuan Dirjen atas permohonan gubernur paling lama 60 hari kerja; bupati/wali kota paling lama 40 hari kerja sejak dokumen lengkap. Penambahan jumlah rangkaian KA: evaluasi paling lama 14 hari kerja.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.1, Hlm. 484–487).',
    obligations: [
      'Memenuhi kewajiban sesuai Standar Peningkatan Perkeretaapian Khusus.',
      'Apabila terdapat penambahan panjang jalur, peningkatan/perubahan fasilitas operasi, serta penambahan sarana perkeretaapian khusus, penyelenggara wajib mengajukan permohonan uji pertama.',
    ],
    additional_info: [],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 484–487)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-09',
    module_name: 'Sertifikasi SDM Perkeretaapian',
    service_name: 'Sertifikasi Kecakapan Awak Sarana Perkeretaapian',
    service_description:
      'Sertifikasi kompetensi bagi awak sarana perkeretaapian (Masinis, Asisten Masinis, awak sarana peralatan khusus, dan sistem otomatis) mencakup pengajuan baru, kenaikan tingkat (pertama, muda, madya), perpanjangan, dan penggantian sertifikat rusak/hilang.',
    audience: 'Awak Sarana / SDM',
    kbli: null,
    keywords: [
      'sertifikat kecakapan',
      'awak sarana',
      'masinis',
      'asisten masinis',
      'tingkat pertama',
      'tingkat muda',
      'tingkat madya',
      'kenaikan tingkat',
      'perpanjangan',
      'logbook',
      'pm 18 2023',
      'uji kompetensi',
      'goa',
      'otomatis',
      'peralatan khusus',
      'asesor',
    ],
    requirements: [
      'Persyaratan Umum (Pasal 13): Sehat jasmani dan rohani serta tidak buta warna (surat keterangan unit pelayanan kesehatan); tinggi badan minimal 160 cm; lulusan minimal SLTA/sederajat atau paket C; tanda lulus Diklat Awak Sarana sesuai sistem pengoperasian dari lembaga/badan hukum terakreditasi Menteri; dan lulus uji kompetensi.',
      'Dokumen Pengajuan Baru (Pasal 16 ayat 2): Surat permohonan; fotokopi KTP atau surat keterangan pengganti KTP; ijazah/surat tanda tamat belajar; surat keterangan sehat; pas foto berwarna latar belakang merah ukuran 3x4 cm sebanyak 1 lembar; tanda bukti lulus diklat yang dilegalisir lembaga terakreditasi Menteri.',
      'Dokumen Kenaikan Tingkat (Pasal 14, 14A, 16 ayat 3): Surat permohonan; surat keterangan sehat; pas foto latar merah 3x4 cm (1 lembar); tanda bukti lulus diklat dilegalisir; catatan jam kerja (logbook disetujui atasan) minimal 1 tahun / 2.000 jam kerja untuk tingkat Muda atau minimal 4 tahun / 8.000 jam kerja untuk tingkat Madya; surat keterangan pelatihan penyegaran jika lulus diklat > 2 tahun; dan Sertifikat Kecakapan yang telah dimiliki.',
      'Dokumen Perpanjangan Sertifikat (Pasal 16 ayat 4–5): Disampaikan paling lambat 45 hari kerja sebelum masa berlaku berakhir melampirkan surat permohonan, surat keterangan sehat, pas foto latar merah 3x4 cm (1 lembar), sertifikat penyegaran/seminar/lokakarya, Sertifikat Kecakapan yang dimiliki, serta lulus uji kompetensi.',
      'Penggantian Rusak/Hilang (Pasal 16 ayat 6): Surat permohonan ke Direktur Jenderal, fotokopi KTP yang masih berlaku, surat keterangan unit kerja, serta sertifikat yang rusak atau surat keterangan kehilangan dari Kepolisian.',
    ],
    workflow: [
      'Permohonan diajukan kepada Direktur Jenderal oleh badan hukum/lembaga diklat terakreditasi Menteri, unit kerja tempat pemohon bekerja, atau penyelenggara Sarana Perkeretaapian (Pasal 16 ayat 1).',
      'Penyelenggaraan ujian/uji kompetensi dilaksanakan paling lambat 15 (lima belas) hari kerja setelah seluruh persyaratan dipenuhi (Pasal 17 ayat 1).',
      'Uji kompetensi meliputi teori, praktek dan/atau uji pengenalan lintas, wawancara, serta tes kesehatan (Pasal 17 ayat 2).',
      'Pemohon yang dinyatakan lulus uji kompetensi diberikan sertifikat paling lambat 15 (lima belas) hari kerja; peserta yang tidak lulus menerima surat pemberitahuan dan dapat diajukan ujian kembali (Pasal 17 ayat 3–4).',
    ],
    estimated_time:
      'Pelaksanaan ujian paling lambat 15 (lima belas) hari kerja setelah seluruh persyaratan dipenuhi; penerbitan sertifikat paling lambat 15 (lima belas) hari kerja setelah lulus uji kompetensi (Pasal 17 ayat 1 & 3). Perpanjangan diajukan paling lambat 45 hari kerja sebelum masa berlaku berakhir.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 18 Tahun 2023 tentang Perubahan atas PM 4 Tahun 2017 (Berita Negara RI Tahun 2023 Nomor 437).',
    obligations: [
      'Memiliki surat keterangan pengenalan lintas dari pejabat berwenang, membawa tanda pengenal awak sarana, dan membawa surat tugas penyelenggara sarana (Pasal 24 ayat 1).',
      'Mengikuti tes kesehatan paling sedikit 2 tahun sekali, mengikuti bimbingan teknis minimal 1 kali dalam 2 tahun, mengoperasikan sarana minimal dalam kurun 2 tahun, serta mengikuti pelatihan penyegaran setiap 2 tahun (Pasal 24).',
      'Mendokumentasikan jumlah jam kerja pada buku catatan jam kerja (logbook) yang disahkan periodik oleh atasan (Pasal 24 ayat 1 huruf i).',
    ],
    additional_info: [
      'Sistem pengoperasian mencakup Manual (GoA 0 & GoA 1), Peralatan Khusus, dan Otomatis (GoA 2, GoA 3, GoA 4) (Pasal 2).',
      'Masa berlaku sertifikat awak sarana peralatan khusus: 4 tahun (Pasal 8 ayat 5). Masa berlaku sertifikat asesor: 5 tahun (Pasal 21 ayat 2).',
      'Catatan Penting: PM 18 Tahun 2023 merupakan peraturan perubahan. Pasal PM 4 Tahun 2017 yang tidak diubah (Pasal 3, 5, 6, 7, 10, 11, 12, 18–20, 22) serta Lampiran format logbook tidak tercantum dalam dokumen ini.',
    ],
    faq: [],
    module_url: SERTIFIKASI_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian (Direktur Jenderal)',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 18 Tahun 2023 tentang Perubahan atas PM 4 Tahun 2017 (BNRI Tahun 2023 Nomor 437)',
    effective_date: '2023-06-09',
    last_updated: '2023-06-09',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: true,
  },
  {
    service_id: 'PH-10',
    module_name: 'Fasilitas Perawatan & Peralatan Khusus',
    service_name: 'Persetujuan Pembangunan Fasilitas Perawatan Sarana Perkeretaapian',
    service_description:
      'Diberikan kepada Badan Usaha Penyelenggara Sarana Perkeretaapian atau Badan Usaha Perawatan Sarana Perkeretaapian yang akan melakukan pembangunan Fasilitas Perawatan (Depo/Balai Yasa).',
    audience: 'Badan Usaha / Operator',
    kbli: '49110; 49120; 49441; 49442; 49450',
    keywords: [
      'fasilitas perawatan',
      'pembangunan depo',
      'balai yasa',
      'perawatan sarana',
    ],
    requirements: [
      'Spesifikasi teknis jalur kereta api untuk perawatan, bangunan utama perawatan, dan bangunan peralatan bantu perawatan yang telah disetujui Direktur Jenderal Perkeretaapian.',
      'Memiliki kerjasama dengan penyelenggara prasarana perkeretaapian umum yang jalur kereta apinya akan disambungkan.',
      'Analisis mengenai dampak lingkungan hidup atau UKL dan UPL.',
      'Peta lokasi pembangunan fasilitas perawatan sarana perkeretaapian.',
      'Memenuhi ketentuan mendirikan bangunan dari instansi yang berwenang.',
    ],
    workflow: [
      'Badan Usaha mengajukan permohonan persetujuan pembangunan fasilitas perawatan sarana perkeretaapian.',
      'Direktur Jenderal Perkeretaapian bersama unit kerja terkait melakukan evaluasi paling lama 30 (tiga puluh) hari kerja setelah permohonan diterima secara lengkap.',
    ],
    estimated_time:
      'Evaluasi paling lama 30 (tiga puluh) hari kerja setelah permohonan diterima secara lengkap.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.8, Hlm. 506–508).',
    obligations: [
      'Melaksanakan pembangunan, menaati peraturan perkeretaapian dan pelestarian lingkungan hidup, serta melaporkan kegiatan pembangunan secara berkala setiap tahun kepada Direktur Jenderal Perkeretaapian.',
    ],
    additional_info: [],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 506–508)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: false,
  },
  {
    service_id: 'PH-11',
    module_name: 'Fasilitas Perawatan & Peralatan Khusus',
    service_name: 'Persetujuan Pengoperasian Fasilitas Perawatan Sarana Perkeretaapian',
    service_description:
      'Diberikan kepada Badan Usaha Penyelenggara Sarana atau Badan Usaha Perawatan Sarana sebagai persyaratan untuk mengoperasikan Fasilitas Perawatan Sarana Perkeretaapian (Depo/Balai Yasa).',
    audience: 'Badan Usaha / Operator',
    kbli: '49110; 49120; 49441; 49442; 49450',
    keywords: [
      'pengoperasian fasilitas perawatan',
      'depo',
      'balai yasa',
      'sertifikat uji jalur perawatan',
    ],
    requirements: [
      'Sertifikat uji jalur untuk perawatan.',
      'Peralatan perawatan sesuai dengan standar dan telah dikalibrasi.',
      'Tenaga perawatan yang dibuktikan dengan sertifikat keahlian.',
      'Memiliki sistem dan prosedur perawatan.',
    ],
    workflow: [
      'Badan Usaha mengajukan permohonan persetujuan pengoperasian fasilitas perawatan sarana perkeretaapian.',
      'Direktur Jenderal Perkeretaapian bersama unit kerja terkait melakukan evaluasi paling lama 30 (tiga puluh) hari kerja setelah permohonan diterima secara lengkap.',
    ],
    estimated_time:
      'Evaluasi paling lama 30 (tiga puluh) hari kerja setelah permohonan diterima secara lengkap.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.9, Hlm. 509–510).',
    obligations: [
      'Melaksanakan perawatan sarana sesuai ketentuan, menaati peraturan perkeretaapian dan lingkungan hidup, serta melaporkan kegiatan operasional perawatan secara berkala setiap tahun kepada Direktur Jenderal Perkeretaapian.',
    ],
    additional_info: [],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 509–510)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: false,
  },
  {
    service_id: 'PH-12',
    module_name: 'Fasilitas Perawatan & Peralatan Khusus',
    service_name: 'Persetujuan Pengoperasian Peralatan Khusus',
    service_description:
      'Diberikan kepada Badan Usaha Penyelenggara Sarana, Pengelola Peralatan Khusus, atau Penyelenggara Prasarana dalam rangka menunjang kegiatan perawatan dan pemeriksaan jalur Kereta Api (lori/kereta inspeksi, kereta penolong, kereta ukur, kereta derek, kereta pemeliharaan jalan rel).',
    audience: 'Badan Usaha / Operator',
    kbli: '49110; 49120; 49441; 49442; 49450',
    keywords: [
      'peralatan khusus',
      'kereta inspeksi',
      'lori',
      'kereta penolong',
      'kereta ukur',
      'kereta derek',
    ],
    requirements: [
      'Spesifikasi teknis peralatan khusus sesuai standar Menteri dan telah mendapat persetujuan Direktur Jenderal Perkeretaapian.',
      'Memiliki perjanjian kerjasama dengan penyelenggara prasarana perkeretaapian umum.',
      'Peralatan khusus yang akan dioperasikan telah lulus uji pertama atau uji berkala (sertifikat uji).',
      'Tersedianya awak sarana, tenaga perawatan, dan tenaga pemeriksa sarana yang memiliki sertifikat kecakapan.',
      'Memiliki sistem dan prosedur pengoperasian, pemeriksaan, dan perawatan peralatan khusus.',
      'Menguasai fasilitas perawatan peralatan khusus.',
    ],
    workflow: [
      'Pemohon mengajukan permohonan persetujuan pengoperasian peralatan khusus beserta persyaratan.',
      'Direktur Jenderal Perkeretaapian bersama unit kerja terkait melakukan evaluasi paling lama 30 (tiga puluh) hari kerja setelah permohonan diterima secara lengkap.',
    ],
    estimated_time:
      'Evaluasi paling lama 30 (tiga puluh) hari kerja setelah permohonan diterima secara lengkap.',
    legal_basis:
      'Peraturan Menteri Perhubungan Nomor PM 1 Tahun 2026 (Bagian D.10, Hlm. 511–512).',
    obligations: [
      'Mengoperasikan dan merawat peralatan khusus sesuai ketentuan yang berlaku, menaati peraturan perkeretaapian, serta melaporkan kegiatan operasional peralatan khusus setiap 6 (enam) bulan kepada Direktur Jenderal Perkeretaapian.',
    ],
    additional_info: [],
    faq: [],
    module_url: PERIZINAN_PORTAL_URL,
    pic_name: 'Direktorat Jenderal Perkeretaapian',
    pic_contact: DEFAULT_PIC_CONTACT,
    source_document:
      'PM 1 Tahun 2026 — Standar Produk/Jasa D. Transportasi Perkeretaapian (Hlm. 511–512)',
    effective_date: '2026-01-01',
    last_updated: '2026-01-01',
    validation_status: 'Tervalidasi',
    content_owner: 'Direktorat Jenderal Perkeretaapian',
    in_catalog: false,
  },
];
