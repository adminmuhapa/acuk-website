// Semua teks yang tampil di website publik.
// Disimpan di Supabase (site_settings row id = "site-content") sebagai JSON,
// dan bisa diubah langsung dari Admin Panel -> Konten Website.
// Gunakan token {brand} untuk nama brand dan {year} untuk tahun berjalan.

// Row khusus di table site_settings untuk menyimpan semua teks website (JSON di kolom about_story).
export const SITE_CONTENT_ID = "site-content";

export const siteContentDefaults = {
  // ===== Navigasi =====
  "nav.home": "Home",
  "nav.about": "About",
  "nav.portfolio": "Portfolio",
  "nav.gallery": "Gallery",
  "nav.fashionShow": "Fashion Show",
  "nav.services": "Services",
  "nav.contact": "Contact",
  "nav.track": "Melacak Pesanan",
  "nav.orderWa": "Order via WA",
  "nav.themeLabel": "Tema Tampilan",
  "nav.waMessage": "Halo {brand}, saya ingin konsultasi pesanan.",

  // ===== Footer =====
  "footer.taglineDesc": "Busana custom yang dibuat dengan detail, rasa, dan keanggunan.",
  "footer.menuTitle": "Menu",
  "footer.servicesTitle": "Layanan",
  "footer.service1": "Custom Design",
  "footer.service2": "Tailoring / Jahit",
  "footer.service3": "Kebaya & Busana Tradisional",
  "footer.service4": "Bridal & Party Dress",
  "footer.contactTitle": "Kontak",
  "footer.rights": "© {year} {brand}. All rights reserved.",
  "footer.adminLink": "Admin",

  // ===== WhatsApp Floating =====
  "wa.floatMessage": "Halo {brand}, saya ingin konsultasi/pesan busana.",

  // ===== Home - Hero =====
  "home.heroEyebrow": "Custom Fashion & Tailoring",
  "home.heroDesc":
    "{brand} menghadirkan busana custom yang dibuat dengan detail, rasa, dan keanggunan — untuk setiap momen berharga Anda.",
  "home.heroCtaWa": "Konsultasi via WhatsApp",
  "home.heroWaMessage": "Halo {brand}, saya ingin konsultasi/pesan busana custom.",
  "home.heroCtaPortfolio": "Lihat Portfolio",
  "home.stat1Title": "Custom",
  "home.stat1Desc": "Dibuat khusus",
  "home.stat2Title": "Detail",
  "home.stat2Desc": "Setiap jahitan",
  "home.stat3Title": "Elegan",
  "home.stat3Desc": "Di setiap momen",
  "home.quote": '"Busana yang mencerminkan dirimu."',
  "home.quoteBy": "— {brand}",
  "home.badgeTitle": "Made with love",
  "home.badgeSub": "& attention to detail",

  // ===== Home - Tentang =====
  "home.aboutEyebrow": "Tentang {brand}",
  "home.aboutTitleLead": "Lebih dari sekadar busana, ini tentang",
  "home.aboutTitleItalic": "karaktermu.",
  "home.aboutDesc2":
    "Setiap karya dibuat melalui proses yang personal — dari konsultasi, pemilihan bahan, hingga jahitan akhir — supaya kamu mendapatkan busana yang nyaman, pas, dan percaya diri memakainya.",
  "home.aboutCta": "Kenali {brand} lebih dekat",

  // ===== Home - Portfolio =====
  "home.portfolioEyebrow": "Portfolio",
  "home.portfolioTitle": "Karya pilihan {brand}",
  "home.portfolioDesc": "Setiap desain dibuat khusus untuk menghadirkan versi terbaik dari dirimu.",
  "home.portfolioCta": "Lihat semua",

  // ===== Home - Layanan =====
  "home.servicesEyebrow": "Layanan",
  "home.servicesTitle": "Apa yang bisa {brand} buat untukmu",
  "home.servicesDesc":
    "Dari konsultasi desain hingga jahitan akhir, semuanya dikerjakan dengan perhatian pada detail.",
  "home.servicesCta": "Diskusikan kebutuhanmu",

  // ===== Home - Fashion Show =====
  "home.showEyebrow": "Fashion Show & Kompetisi",
  "home.showTitle": "Karya yang pernah tampil di panggung.",
  "home.showCta": "Lihat dokumentasi",

  // ===== Home - CTA =====
  "home.ctaEyebrow": "Mulai dari ide kecil",
  "home.ctaTitleLead": "Punya ide busana impian?",
  "home.ctaTitleItalic": "Mari wujudkan.",
  "home.ctaDesc":
    "Ceritakan kebutuhanmu lewat WhatsApp. {brand} akan bantu dari konsultasi desain sampai busana siap dipakai.",
  "home.ctaPrimary": "Chat WhatsApp",
  "home.ctaSecondary": "Melacak pesanan",

  // ===== Halaman About =====
  "about.heroEyebrow": "Tentang {brand}",
  "about.heroTitleLead": "Dibuat dengan hati,",
  "about.heroTitleItalic": "untukmu.",
  "about.storyEyebrow": "Cerita {brand}",
  "about.storyTitle": "Setiap jahitan punya cerita.",
  "about.value1Title": "Personal",
  "about.value1Desc": "Desain disesuaikan dengan karakter dan kebutuhanmu.",
  "about.value2Title": "Presisi",
  "about.value2Desc": "Ukuran dan detail dikerjakan dengan teliti.",
  "about.value3Title": "Elegan",
  "about.value3Desc": "Hasil akhir yang rapi, anggun, dan berkelas.",
  "about.processEyebrow": "Proses",
  "about.processTitle": "Dari ide sampai jadi",
  "about.processDesc":
    "Proses yang nyaman dan transparan, supaya kamu tahu setiap langkah pembuatan busanamu.",
  "about.step1Title": "Konsultasi",
  "about.step1Desc": "Ceritakan kebutuhan, referensi, dan momen yang ingin kamu hadiri.",
  "about.step2Title": "Desain & Bahan",
  "about.step2Desc": "Pilih model, warna, dan bahan yang paling cocok.",
  "about.step3Title": "Pengukuran & Jahit",
  "about.step3Desc": "Proses jahit dilakukan dengan detail dan presisi.",
  "about.step4Title": "Fitting & Selesai",
  "about.step4Desc": "Pastikan semuanya pas sebelum busana diserahkan.",
  "about.cta": "Lihat layanan",

  // ===== Halaman Portfolio =====
  "portfolio.eyebrow": "Portfolio",
  "portfolio.titleLead": "Karya yang berbicara lewat",
  "portfolio.titleItalic": "detail.",
  "portfolio.desc":
    "Jelajahi koleksi busana custom yang pernah dibuat {brand} — dari casual, kebaya, hingga bridal.",
  "portfolio.allCategory": "Semua",
  "portfolio.empty": "Belum ada karya yang ditambahkan.",

  // ===== Detail Portfolio =====
  "portfolioDetail.back": "Kembali ke Portfolio",
  "portfolioDetail.labelCategory": "Kategori",
  "portfolioDetail.labelYear": "Tahun",
  "portfolioDetail.labelCreator": "Dibuat oleh",
  "portfolioDetail.orderCta": "Pesan desain serupa",
  "portfolioDetail.contactCta": "Hubungi kami",
  "portfolioDetail.othersEyebrow": "Karya lainnya",
  "portfolioDetail.othersTitle": "Lihat karya lain",
  "portfolioDetail.waMessage": 'Halo {brand}, saya tertarik dengan karya "{item}". Boleh konsultasi?',

  // ===== Halaman Gallery =====
  "gallery.eyebrow": "Gallery",
  "gallery.titleLead": "Momen & detail",
  "gallery.titleItalic": "di balik karya.",
  "gallery.desc": "Dari proses jahit, pemilihan kain, hingga hasil akhir yang siap dipakai.",

  // ===== Halaman Fashion Show =====
  "fashionShow.eyebrow": "Fashion Show & Kompetisi",
  "fashionShow.titleLead": "Jejak karya di",
  "fashionShow.titleItalic": "panggung.",
  "fashionShow.desc": "Dokumentasi momen ketika karya {brand} tampil di fashion show dan kompetisi.",

  // ===== Halaman Services =====
  "servicesPage.eyebrow": "Layanan",
  "servicesPage.titleLead": "Layanan yang dibuat",
  "servicesPage.titleItalic": "untukmu.",
  "servicesPage.desc":
    "Apapun kebutuhan busanamu — dari desain custom, jahit, kebaya, hingga gaun spesial — {brand} siap membantu mewujudkannya dengan hasil yang rapi dan elegan.",
  "servicesPage.stepsEyebrow": "Cara Pemesanan",
  "servicesPage.stepsTitle": "Mudah, personal, dan transparan.",
  "servicesPage.stepsDesc":
    "Kamu bisa mulai hanya dengan chat WhatsApp. Ceritakan idemu, sisanya biar {brand} bantu.",
  "servicesPage.stepsCta": "Mulai konsultasi",
  "servicesPage.stepLabel": "Langkah {n}.",
  "servicesPage.step1": "Hubungi {brand} via WhatsApp dan ceritakan kebutuhanmu.",
  "servicesPage.step2": "Konsultasi desain, bahan, dan estimasi biaya.",
  "servicesPage.step3": "Pengukuran dan konfirmasi detail pesanan.",
  "servicesPage.step4": "Proses pengerjaan dengan update progres yang bisa dilacak.",
  "servicesPage.step5": "Fitting, pelunasan, dan pesanan siap diserahkan.",
  "servicesPage.waMessage": "Halo {brand}, saya ingin konsultasi layanan.",

  // ===== Halaman Contact =====
  "contact.eyebrow": "Contact",
  "contact.titleLead": "Mari mulai",
  "contact.titleItalic": "percakapan.",
  "contact.desc":
    "Punya ide busana atau ingin konsultasi? Hubungi {brand} lewat WhatsApp atau kirim pesan di sini.",
  "contact.infoTitle": "Informasi Kontak",
  "contact.infoDesc":
    "Respon lebih cepat melalui WhatsApp. Jangan ragu untuk tanya dulu — konsultasi gratis.",
  "contact.labelWhatsApp": "WhatsApp",
  "contact.labelEmail": "Email",
  "contact.labelInstagram": "Instagram",
  "contact.labelLocation": "Lokasi",
  "contact.hoursTitle": "Jam respons",
  "contact.hoursDesc":
    "Senin – Sabtu, 09.00 – 17.00 WIB. Pesan di luar jam kerja akan dibalas secepatnya.",
  "contact.formTitle": "Kirim Pesan",
  "contact.formDesc": "Form ini akan langsung meneruskan pesanmu ke WhatsApp {brand}.",
  "contact.formNameLabel": "Nama",
  "contact.formNamePlaceholder": "Nama kamu",
  "contact.formPhoneLabel": "No. WhatsApp / HP",
  "contact.formPhonePlaceholder": "08xxxxxxxxxx",
  "contact.formMessageLabel": "Pesan / Kebutuhan",
  "contact.formMessagePlaceholder": "Ceritakan busana yang kamu inginkan...",
  "contact.formSubmit": "Kirim via WhatsApp",
  "contact.formWaMessage": "Halo {brand}, saya {name} ({phone}).\n\n{message}",

  // ===== Halaman Melacak Pesanan =====
  "track.eyebrow": "Melacak Pesanan",
  "track.titleLead": "Cek progres",
  "track.titleItalic": "pesananmu.",
  "track.desc":
    "Masukkan kode pesanan (contoh: ACK-2026-001) untuk melihat status pengerjaan.",
  "track.placeholder": "Masukkan Order ID, mis. ACK-2026-001",
  "track.searchButton": "Cari",
  "track.searching": "Mencari...",
  "track.demoHint": "Coba demo: ACK-2026-001, ACK-2026-002, ACK-2026-003",
  "track.loading": "Mencari data pesanan...",
  "track.notFoundTitle": "Pesanan tidak ditemukan",
  "track.notFoundDesc":
    "Pastikan kode pesanan benar. Jika butuh bantuan, hubungi {brand} via WhatsApp.",
  "track.detailEyebrow": "Detail Pesanan",
  "track.labelOrderDate": "Tanggal Pesan",
  "track.labelEstDone": "Estimasi Selesai",
  "track.labelTotal": "Total",
  "track.labelRemaining": "Sisa Pembayaran",
  "track.progressTitle": "Progres pengerjaan",
  "track.noteLabel": "Catatan pesanan:",
  "track.stagesTitle": "Tahapan",
  "track.historyTitle": "Riwayat Update",
  "track.noHistory": "Belum ada riwayat.",
  "track.emptyHint": "Masukkan kode pesanan untuk melihat progres.",

  // ===== Halaman 404 & Loading =====
  "notFound.title": "Halaman tidak ditemukan",
  "notFound.desc":
    "Halaman yang kamu cari mungkin sudah dipindahkan atau tautannya tidak lagi tersedia.",
  "notFound.homeCta": "Kembali ke Beranda",
  "notFound.portfolioCta": "Lihat Portfolio",
  "loading.text": "Memuat halaman...",
} as const;

export type ContentKey = keyof typeof siteContentDefaults;
export type SiteContent = Record<ContentKey, string>;

export type ContentField = {
  key: ContentKey;
  label: string;
  type?: "text" | "textarea";
  hint?: string;
};

export type ContentGroup = {
  id: string;
  title: string;
  description?: string;
  fields: ContentField[];
};

const text = (key: ContentKey, label: string, hint?: string): ContentField => ({
  key,
  label,
  type: "text",
  hint,
});
const area = (key: ContentKey, label: string, hint?: string): ContentField => ({
  key,
  label,
  type: "textarea",
  hint,
});

export const contentGroups: ContentGroup[] = [
  {
    id: "nav",
    title: "Menu & Navigasi",
    description: "Teks menu di navbar atas dan label tema.",
    fields: [
      text("nav.home", "Menu: Home"),
      text("nav.about", "Menu: About"),
      text("nav.portfolio", "Menu: Portfolio"),
      text("nav.gallery", "Menu: Gallery"),
      text("nav.fashionShow", "Menu: Fashion Show"),
      text("nav.services", "Menu: Services"),
      text("nav.contact", "Menu: Contact"),
      text("nav.track", "Menu: Melacak Pesanan"),
      text("nav.orderWa", "Tombol: Order via WA"),
      text("nav.themeLabel", "Label tema tampilan"),
      text("nav.waMessage", "Pesan WhatsApp dari tombol Order", "Boleh pakai {brand}"),
    ],
  },
  {
    id: "footer",
    title: "Footer",
    description: "Teks di bagian bawah website.",
    fields: [
      area("footer.taglineDesc", "Deskripsi di bawah tagline"),
      text("footer.menuTitle", "Judul kolom Menu"),
      text("footer.servicesTitle", "Judul kolom Layanan"),
      text("footer.service1", "Layanan footer 1"),
      text("footer.service2", "Layanan footer 2"),
      text("footer.service3", "Layanan footer 3"),
      text("footer.service4", "Layanan footer 4"),
      text("footer.contactTitle", "Judul kolom Kontak"),
      text("footer.rights", "Teks hak cipta", "Boleh pakai {year} dan {brand}"),
      text("footer.adminLink", "Teks tautan Admin"),
    ],
  },
  {
    id: "wa",
    title: "Tombol WhatsApp Melayang",
    fields: [
      text("wa.floatMessage", "Pesan WhatsApp tombol melayang", "Boleh pakai {brand}"),
    ],
  },
  {
    id: "home-hero",
    title: "Home — Hero",
    description: "Bagian paling atas homepage. Judul besar memakai Tagline dari menu Pengaturan.",
    fields: [
      text("home.heroEyebrow", "Label kecil di atas judul"),
      area("home.heroDesc", "Deskripsi hero", "Boleh pakai {brand}"),
      text("home.heroCtaWa", "Tombol utama (WhatsApp)"),
      text("home.heroWaMessage", "Pesan WhatsApp tombol utama", "Boleh pakai {brand}"),
      text("home.heroCtaPortfolio", "Tombol kedua (Portfolio)"),
      text("home.stat1Title", "Sorotan 1 — judul"),
      text("home.stat1Desc", "Sorotan 1 — keterangan"),
      text("home.stat2Title", "Sorotan 2 — judul"),
      text("home.stat2Desc", "Sorotan 2 — keterangan"),
      text("home.stat3Title", "Sorotan 3 — judul"),
      text("home.stat3Desc", "Sorotan 3 — keterangan"),
      area("home.quote", "Kutipan di kartu foto"),
      text("home.quoteBy", "Penulis kutipan", "Boleh pakai {brand}"),
      text("home.badgeTitle", "Badge foto about — judul"),
      text("home.badgeSub", "Badge foto about — keterangan"),
    ],
  },
  {
    id: "home-about",
    title: "Home — Tentang",
    description: "Bagian tentang brand di homepage. Deskripsi singkat diambil dari menu Pengaturan.",
    fields: [
      text("home.aboutEyebrow", "Label kecil"),
      text("home.aboutTitleLead", "Judul — baris pertama"),
      text("home.aboutTitleItalic", "Judul — bagian miring"),
      area("home.aboutDesc2", "Paragraf kedua"),
      text("home.aboutCta", "Tombol menuju About", "Boleh pakai {brand}"),
    ],
  },
  {
    id: "home-portfolio",
    title: "Home — Portfolio",
    fields: [
      text("home.portfolioEyebrow", "Label kecil"),
      text("home.portfolioTitle", "Judul bagian", "Boleh pakai {brand}"),
      area("home.portfolioDesc", "Deskripsi"),
      text("home.portfolioCta", "Tombol lihat semua"),
    ],
  },
  {
    id: "home-services",
    title: "Home — Layanan",
    fields: [
      text("home.servicesEyebrow", "Label kecil"),
      text("home.servicesTitle", "Judul bagian", "Boleh pakai {brand}"),
      area("home.servicesDesc", "Deskripsi"),
      text("home.servicesCta", "Tombol konsultasi"),
    ],
  },
  {
    id: "home-show",
    title: "Home — Fashion Show",
    fields: [
      text("home.showEyebrow", "Label kecil"),
      text("home.showTitle", "Judul bagian"),
      text("home.showCta", "Tombol dokumentasi"),
    ],
  },
  {
    id: "home-cta",
    title: "Home — Ajakan (CTA)",
    fields: [
      text("home.ctaEyebrow", "Label kecil"),
      text("home.ctaTitleLead", "Judul — baris pertama"),
      text("home.ctaTitleItalic", "Judul — bagian miring"),
      area("home.ctaDesc", "Deskripsi", "Boleh pakai {brand}"),
      text("home.ctaPrimary", "Tombol utama"),
      text("home.ctaSecondary", "Tombol kedua"),
    ],
  },
  {
    id: "about",
    title: "Halaman About",
    description: "Judul dan teks halaman About. Deskripsi singkat & cerita brand diambil dari menu Pengaturan.",
    fields: [
      text("about.heroEyebrow", "Label kecil hero", "Boleh pakai {brand}"),
      text("about.heroTitleLead", "Judul hero — baris pertama"),
      text("about.heroTitleItalic", "Judul hero — bagian miring"),
      text("about.storyEyebrow", "Label cerita brand"),
      text("about.storyTitle", "Judul cerita brand"),
      text("about.value1Title", "Nilai 1 — judul"),
      area("about.value1Desc", "Nilai 1 — deskripsi"),
      text("about.value2Title", "Nilai 2 — judul"),
      area("about.value2Desc", "Nilai 2 — deskripsi"),
      text("about.value3Title", "Nilai 3 — judul"),
      area("about.value3Desc", "Nilai 3 — deskripsi"),
      text("about.processEyebrow", "Label proses"),
      text("about.processTitle", "Judul proses"),
      area("about.processDesc", "Deskripsi proses"),
      text("about.step1Title", "Langkah 1 — judul"),
      area("about.step1Desc", "Langkah 1 — deskripsi"),
      text("about.step2Title", "Langkah 2 — judul"),
      area("about.step2Desc", "Langkah 2 — deskripsi"),
      text("about.step3Title", "Langkah 3 — judul"),
      area("about.step3Desc", "Langkah 3 — deskripsi"),
      text("about.step4Title", "Langkah 4 — judul"),
      area("about.step4Desc", "Langkah 4 — deskripsi"),
      text("about.cta", "Tombol lihat layanan"),
    ],
  },
  {
    id: "portfolio",
    title: "Halaman Portfolio",
    fields: [
      text("portfolio.eyebrow", "Label kecil"),
      text("portfolio.titleLead", "Judul — baris pertama"),
      text("portfolio.titleItalic", "Judul — bagian miring"),
      area("portfolio.desc", "Deskripsi", "Boleh pakai {brand}"),
      text("portfolio.allCategory", "Label kategori semua"),
      text("portfolio.empty", "Pesan bila belum ada karya"),
    ],
  },
  {
    id: "portfolio-detail",
    title: "Detail Portfolio",
    fields: [
      text("portfolioDetail.back", "Tautan kembali"),
      text("portfolioDetail.labelCategory", "Label kategori"),
      text("portfolioDetail.labelYear", "Label tahun"),
      text("portfolioDetail.labelCreator", "Label dibuat oleh"),
      text("portfolioDetail.orderCta", "Tombol pesan desain serupa"),
      text("portfolioDetail.contactCta", "Tombol hubungi kami"),
      text("portfolioDetail.othersEyebrow", "Label karya lainnya"),
      text("portfolioDetail.othersTitle", "Judul karya lainnya"),
      area("portfolioDetail.waMessage", "Pesan WhatsApp", "Boleh pakai {brand} dan {item}"),
    ],
  },
  {
    id: "gallery",
    title: "Halaman Gallery",
    fields: [
      text("gallery.eyebrow", "Label kecil"),
      text("gallery.titleLead", "Judul — baris pertama"),
      text("gallery.titleItalic", "Judul — bagian miring"),
      area("gallery.desc", "Deskripsi"),
    ],
  },
  {
    id: "fashion-show",
    title: "Halaman Fashion Show",
    fields: [
      text("fashionShow.eyebrow", "Label kecil"),
      text("fashionShow.titleLead", "Judul — baris pertama"),
      text("fashionShow.titleItalic", "Judul — bagian miring"),
      area("fashionShow.desc", "Deskripsi", "Boleh pakai {brand}"),
    ],
  },
  {
    id: "services",
    title: "Halaman Services",
    description: "Judul halaman Services dan langkah pemesanan. Daftar layanan diatur di menu Services.",
    fields: [
      text("servicesPage.eyebrow", "Label kecil"),
      text("servicesPage.titleLead", "Judul — baris pertama"),
      text("servicesPage.titleItalic", "Judul — bagian miring"),
      area("servicesPage.desc", "Deskripsi", "Boleh pakai {brand}"),
      text("servicesPage.stepsEyebrow", "Label cara pemesanan"),
      text("servicesPage.stepsTitle", "Judul cara pemesanan"),
      area("servicesPage.stepsDesc", "Deskripsi cara pemesanan"),
      text("servicesPage.stepsCta", "Tombol mulai konsultasi"),
      text("servicesPage.stepLabel", "Awalan tiap langkah", "Boleh pakai {n} untuk nomor langkah"),
      area("servicesPage.step1", "Langkah 1"),
      area("servicesPage.step2", "Langkah 2"),
      area("servicesPage.step3", "Langkah 3"),
      area("servicesPage.step4", "Langkah 4"),
      area("servicesPage.step5", "Langkah 5"),
      text("servicesPage.waMessage", "Pesan WhatsApp", "Boleh pakai {brand}"),
    ],
  },
  {
    id: "contact",
    title: "Halaman Contact",
    description: "Teks halaman kontak dan formulir pesan.",
    fields: [
      text("contact.eyebrow", "Label kecil"),
      text("contact.titleLead", "Judul — baris pertama"),
      text("contact.titleItalic", "Judul — bagian miring"),
      area("contact.desc", "Deskripsi", "Boleh pakai {brand}"),
      text("contact.infoTitle", "Judul informasi kontak"),
      area("contact.infoDesc", "Deskripsi informasi kontak"),
      text("contact.labelWhatsApp", "Label WhatsApp"),
      text("contact.labelEmail", "Label Email"),
      text("contact.labelInstagram", "Label Instagram"),
      text("contact.labelLocation", "Label Lokasi"),
      text("contact.hoursTitle", "Judul jam respons"),
      area("contact.hoursDesc", "Deskripsi jam respons"),
      text("contact.formTitle", "Formulir — judul"),
      area("contact.formDesc", "Formulir — deskripsi"),
      text("contact.formNameLabel", "Formulir — label nama"),
      text("contact.formNamePlaceholder", "Formulir — placeholder nama"),
      text("contact.formPhoneLabel", "Formulir — label WhatsApp/HP"),
      text("contact.formPhonePlaceholder", "Formulir — placeholder WhatsApp/HP"),
      text("contact.formMessageLabel", "Formulir — label pesan"),
      text("contact.formMessagePlaceholder", "Formulir — placeholder pesan"),
      text("contact.formSubmit", "Formulir — tombol kirim"),
      area(
        "contact.formWaMessage",
        "Formulir — template pesan WhatsApp",
        "Boleh pakai {brand}, {name}, {phone}, {message}"
      ),
    ],
  },
  {
    id: "track",
    title: "Halaman Melacak Pesanan",
    fields: [
      text("track.eyebrow", "Label kecil"),
      text("track.titleLead", "Judul — baris pertama"),
      text("track.titleItalic", "Judul — bagian miring"),
      area("track.desc", "Deskripsi"),
      text("track.placeholder", "Placeholder kolom kode"),
      text("track.searchButton", "Tombol cari"),
      text("track.searching", "Tombol saat mencari"),
      text("track.demoHint", "Petunjuk kode demo"),
      text("track.loading", "Teks saat memuat"),
      text("track.notFoundTitle", "Judul pesanan tidak ditemukan"),
      area("track.notFoundDesc", "Deskripsi pesanan tidak ditemukan", "Boleh pakai {brand}"),
      text("track.detailEyebrow", "Label detail pesanan"),
      text("track.labelOrderDate", "Label tanggal pesan"),
      text("track.labelEstDone", "Label estimasi selesai"),
      text("track.labelTotal", "Label total"),
      text("track.labelRemaining", "Label sisa pembayaran"),
      text("track.progressTitle", "Label progres"),
      text("track.noteLabel", "Label catatan"),
      text("track.stagesTitle", "Judul tahapan"),
      text("track.historyTitle", "Judul riwayat update"),
      text("track.noHistory", "Teks belum ada riwayat"),
      text("track.emptyHint", "Petunjuk awal"),
    ],
  },
  {
    id: "common",
    title: "Halaman 404 & Loading",
    description: "Teks halaman saat alamat tidak ditemukan dan teks saat halaman sedang dimuat.",
    fields: [
      text("notFound.title", "Judul halaman 404"),
      area("notFound.desc", "Deskripsi halaman 404"),
      text("notFound.homeCta", "Tombol kembali ke beranda"),
      text("notFound.portfolioCta", "Tombol lihat portfolio"),
      text("loading.text", "Teks saat memuat halaman"),
    ],
  },
];

/** Gabungkan data dari database dengan default, abaikan nilai yang bukan string. */
export function mergeContent(raw: unknown): SiteContent {
  const out = { ...siteContentDefaults } as SiteContent;
  if (raw && typeof raw === "object") {
    for (const key of Object.keys(siteContentDefaults) as ContentKey[]) {
      const v = (raw as Record<string, unknown>)[key];
      if (typeof v === "string") out[key] = v;
    }
  }
  return out;
}

/** Ganti token {brand}, {year}, {item}, dll. dengan nilainya. Token tak dikenal dibiarkan. */
export function fillTemplate(
  template: string,
  vars: Record<string, string | number | undefined | null>
): string {
  if (!template) return "";
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const v = vars[key.toLowerCase()];
    return v === undefined || v === null ? match : String(v);
  });
}
