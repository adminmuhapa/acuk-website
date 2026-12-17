import type {
  PortfolioItem,
  GalleryItem,
  FashionShow,
  Service,
  Customer,
  Order,
  OrderProgress,
  Invoice,
  Receipt,
  Payment,
  SiteSettings,
} from "./types";

export const defaultSettings: SiteSettings = {
  brand: "ACUK COLLECTION",
  tagline: "Show Your Personality With Your Fashion Choice",
  whatsapp: "6289655375984",
  email: "acukcolection@gmail.com",
  instagram: "@acukcollection",
  address: "Indonesia",
  about_short:
    "ACUK COLLECTION adalah fashion designer yang menghadirkan busana custom dengan sentuhan elegan, berkarakter, dan mewah untuk setiap momen berharga Anda.",
  about_story:
    "Berawal dari kecintaan pada detail dan keindahan kain, ACUK COLLECTION hadir untuk mewujudkan busana yang bukan hanya indah dipandang, tetapi juga mencerminkan karakter pemakainya.\n\nSetiap karya dibuat dengan proses yang teliti — mulai dari konsultasi desain, pemilihan bahan, hingga jahitan akhir. Bagi ACUK COLLECTION, busana adalah cara untuk merayakan kepercayaan diri dan keanggunan yang berkarakter.\n\nDari busana sehari-hari hingga gaun untuk momen spesial, ACUK COLLECTION berkomitmen menghadirkan hasil yang rapi, nyaman, dan berkesan.",
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    name: "Rose Evening Gown",
    category: "Evening Wear",
    description: "Gaun malam dengan siluet anggun, detail drapery lembut, dan sentuhan warna rose yang feminin.",
    image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop",
    year: "2026",
    featured: true,
  },
  {
    id: "p2",
    name: "Modern Kebaya",
    category: "Traditional",
    description: "Kebaya modern dengan potongan bersih dan detail payet halus untuk tampilan elegan yang timeless.",
    image_url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop",
    year: "2025",
    featured: true,
  },
  {
    id: "p3",
    name: "Blush Bridal Look",
    category: "Bridal",
    description: "Busana pengantin bernuansa blush dengan detail renda dan siluet yang lembut dan romantis.",
    image_url: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1200&auto=format&fit=crop",
    year: "2025",
    featured: true,
  },
  {
    id: "p4",
    name: "Linen Day Dress",
    category: "Casual",
    description: "Dress kasual berbahan linen dengan potongan nyaman untuk tampilan effortless yang tetap rapi.",
    image_url: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1200&auto=format&fit=crop",
    year: "2026",
  },
  {
    id: "p5",
    name: "Statement Cape Set",
    category: "Custom",
    description: "Set busana custom dengan cape dramatis, dirancang untuk tampil percaya diri di acara spesial.",
    image_url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    year: "2025",
  },
  {
    id: "p6",
    name: "Lavender Silk Tunic",
    category: "Casual",
    description: "Tunik ungu lembut dengan detail minimalis, cocok untuk gaya feminin sehari-hari.",
    image_url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
    year: "2026",
  },
];

export const galleryItems: GalleryItem[] = [
  { id: "g1", title: "Detail Jahitan", category: "Detail", image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop" },
  { id: "g2", title: "Proses Desain", category: "Behind the Scene", image_url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop" },
  { id: "g3", title: "Pemilihan Kain", category: "Behind the Scene", image_url: "https://images.unsplash.com/photo-1528459061998-56fd57ad86e3?q=80&w=1200&auto=format&fit=crop" },
  { id: "g4", title: "Evening Collection", category: "Collection", image_url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop" },
  { id: "g5", title: "Fitting Session", category: "Behind the Scene", image_url: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=1200&auto=format&fit=crop" },
  { id: "g6", title: "Final Look", category: "Collection", image_url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop" },
];

export const fashionShows: FashionShow[] = [
  {
    id: "fs1",
    title: "Bloom in Elegance",
    event: "Local Fashion Showcase",
    location: "Payakumbuh, Sumatera Barat",
    date: "2025-11-15",
    description: "Menampilkan koleksi busana feminin dengan palet warna ungu lembut dan netral gelap, menonjolkan siluet anggun dan detail handmade.",
    image_url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "fs2",
    title: "Heritage Reimagined",
    event: "Fashion Design Competition",
    location: "Padang, Sumatera Barat",
    date: "2024-08-20",
    description: "Interpretasi modern busana tradisional dengan sentuhan kontemporer, memadukan warisan budaya dan gaya masa kini.",
    image_url: "https://images.unsplash.com/photo-1537832816519-689ad163238b?q=80&w=1200&auto=format&fit=crop",
  },
];

export const services: Service[] = [
  { id: "s1", name: "Custom Design", description: "Rancang busana dari nol sesuai keinginan, bentuk tubuh, dan momen spesial Anda.", price_note: "Mulai dari konsultasi", icon: "sparkles" },
  { id: "s2", name: "Tailoring / Jahit", description: "Jasa jahit dengan hasil rapi dan presisi, dari busana harian hingga busana acara.", price_note: "Harga menyesuaikan desain", icon: "scissors" },
  { id: "s3", name: "Kebaya & Busana Tradisional", description: "Pembuatan kebaya dan busana tradisional dengan sentuhan modern yang elegan.", price_note: "Harga menyesuaikan bahan", icon: "flower" },
  { id: "s4", name: "Bridal & Party Dress", description: "Gaun pengantin dan pesta yang dibuat khusus untuk membuat momen Anda tak terlupakan.", price_note: "By consultation", icon: "heart" },
  { id: "s5", name: "Alteration / Permak", description: "Perbaikan dan penyesuaian ukuran busana agar pas dan nyaman dipakai.", price_note: "Mulai dari Rp50.000", icon: "ruler" },
  { id: "s6", name: "Fashion Consultation", description: "Konsultasi gaya, pilihan kain, dan desain yang paling cocok untuk Anda.", price_note: "Gratis via WhatsApp", icon: "message" },
];

export const customers: Customer[] = [
  { id: "c1", name: "Nadia Putri", phone: "081234567801", email: "nadia@email.com", address: "Payakumbuh", created_at: "2026-03-01" },
  { id: "c2", name: "Rani Amalia", phone: "081234567802", email: "rani@email.com", address: "Bukittinggi", created_at: "2026-03-15" },
  { id: "c3", name: "Siti Rahma", phone: "081234567803", email: "siti@email.com", address: "Padang", created_at: "2026-04-02" },
];

export const orders: Order[] = [
  {
    id: "o1",
    order_code: "ACK-2026-001",
    customer_name: "Nadia Putri",
    customer_phone: "081234567801",
    service: "Bridal & Party Dress",
    description: "Gaun pesta warna dusty lilac, bahan satin + tile, detail payet.",
    status: "Proses penjahitan",
    progress: 60,
    total: 2500000,
    paid: 1500000,
    estimated_done: "2026-04-25",
    created_at: "2026-04-01",
  },
  {
    id: "o2",
    order_code: "ACK-2026-002",
    customer_name: "Rani Amalia",
    customer_phone: "081234567802",
    service: "Kebaya & Busana Tradisional",
    description: "Kebaya modern warna putih, bordir motif elegan.",
    status: "Konsultasi desain",
    progress: 15,
    total: 1800000,
    paid: 500000,
    estimated_done: "2026-05-10",
    created_at: "2026-04-10",
  },
  {
    id: "o3",
    order_code: "ACK-2026-003",
    customer_name: "Siti Rahma",
    customer_phone: "081234567803",
    service: "Custom Design",
    description: "Dress casual linen warna cream, potongan A-line.",
    status: "Selesai",
    progress: 100,
    total: 750000,
    paid: 750000,
    estimated_done: "2026-04-12",
    created_at: "2026-03-28",
  },
];

export const orderProgress: OrderProgress[] = [
  { id: "op1", order_code: "ACK-2026-001", status: "Pesanan diterima", note: "Pesanan masuk dan dicatat.", created_at: "2026-04-01T09:00:00" },
  { id: "op2", order_code: "ACK-2026-001", status: "Konsultasi desain", note: "Diskusi model dan referensi gaun.", created_at: "2026-04-02T10:00:00" },
  { id: "op3", order_code: "ACK-2026-001", status: "Pengukuran", note: "Pengukuran detail selesai.", created_at: "2026-04-03T14:00:00" },
  { id: "op4", order_code: "ACK-2026-001", status: "Proses desain", note: "Sketsa final disetujui customer.", created_at: "2026-04-05T11:00:00" },
  { id: "op5", order_code: "ACK-2026-001", status: "Proses penjahitan", note: "Sedang dalam tahap jahit.", created_at: "2026-04-10T09:30:00" },
  { id: "op6", order_code: "ACK-2026-002", status: "Pesanan diterima", note: "Pesanan masuk.", created_at: "2026-04-10T08:00:00" },
  { id: "op7", order_code: "ACK-2026-002", status: "Konsultasi desain", note: "Menentukan model bordir.", created_at: "2026-04-11T13:00:00" },
  { id: "op8", order_code: "ACK-2026-003", status: "Pesanan diterima", note: "Pesanan masuk.", created_at: "2026-03-28T09:00:00" },
  { id: "op9", order_code: "ACK-2026-003", status: "Konsultasi desain", note: "Selesai konsultasi.", created_at: "2026-03-29T10:00:00" },
  { id: "op10", order_code: "ACK-2026-003", status: "Pengukuran", note: "Pengukuran selesai.", created_at: "2026-03-29T15:00:00" },
  { id: "op11", order_code: "ACK-2026-003", status: "Proses desain", note: "Pola selesai.", created_at: "2026-03-30T09:00:00" },
  { id: "op12", order_code: "ACK-2026-003", status: "Proses penjahitan", note: "Proses jahit.", created_at: "2026-04-02T09:00:00" },
  { id: "op13", order_code: "ACK-2026-003", status: "Finishing", note: "Finishing rapi.", created_at: "2026-04-10T09:00:00" },
  { id: "op14", order_code: "ACK-2026-003", status: "Quality control", note: "Lolos QC.", created_at: "2026-04-11T09:00:00" },
  { id: "op15", order_code: "ACK-2026-003", status: "Selesai", note: "Siap diambil.", created_at: "2026-04-12T09:00:00" },
];

export const invoices: Invoice[] = [
  {
    id: "inv1",
    invoice_no: "INV-2026-001",
    order_code: "ACK-2026-001",
    customer_name: "Nadia Putri",
    customer_phone: "081234567801",
    items: [{ name: "Gaun pesta custom (satin + tile + payet)", qty: 1, price: 2500000 }],
    total: 2500000,
    paid: 1500000,
    status: "Belum Lunas",
    issued_at: "2026-04-01",
    due_at: "2026-04-25",
    notes: "DP 60% diterima. Pelunasan saat pengambilan.",
  },
  {
    id: "inv2",
    invoice_no: "INV-2026-002",
    order_code: "ACK-2026-002",
    customer_name: "Rani Amalia",
    customer_phone: "081234567802",
    items: [{ name: "Kebaya modern bordir motif elegan", qty: 1, price: 1800000 }],
    total: 1800000,
    paid: 500000,
    status: "Belum Lunas",
    issued_at: "2026-04-10",
    due_at: "2026-05-10",
    notes: "DP awal diterima.",
  },
  {
    id: "inv3",
    invoice_no: "INV-2026-003",
    order_code: "ACK-2026-003",
    customer_name: "Siti Rahma",
    customer_phone: "081234567803",
    items: [{ name: "Dress casual linen A-line", qty: 1, price: 750000 }],
    total: 750000,
    paid: 750000,
    status: "Lunas",
    issued_at: "2026-03-28",
    due_at: "2026-04-12",
    notes: "Lunas.",
  },
];

export const receipts: Receipt[] = [
  { id: "r1", receipt_no: "KWT-2026-001", invoice_no: "INV-2026-001", order_code: "ACK-2026-001", customer_name: "Nadia Putri", amount: 1500000, method: "Transfer Bank", paid_at: "2026-04-01", notes: "DP 60%" },
  { id: "r2", receipt_no: "KWT-2026-002", invoice_no: "INV-2026-002", order_code: "ACK-2026-002", customer_name: "Rani Amalia", amount: 500000, method: "Transfer Bank", paid_at: "2026-04-10", notes: "DP awal" },
  { id: "r3", receipt_no: "KWT-2026-003", invoice_no: "INV-2026-003", order_code: "ACK-2026-003", customer_name: "Siti Rahma", amount: 750000, method: "Tunai", paid_at: "2026-04-12", notes: "Pelunasan" },
];

// Pemasukan manual / offline (hanya untuk mode demo lokal).
export const payments: Payment[] = [
  { id: "pay1", order_code: "", amount: 350000, method: "Tunai", paid_at: "2026-04-05", notes: "Penjualan offline di toko" },
  { id: "pay2", order_code: "", amount: 125000, method: "QRIS", paid_at: "2026-04-11", notes: "Jasa permak celana" },
];

export function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export function formatDate(dateStr: string) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export function formatDateShort(dateStr: string) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

export function waLink(phone: string, text: string) {
  const p = phone.replace(/[^0-9]/g, "").replace(/^0/, "62");
  return `https://wa.me/${p}?text=${encodeURIComponent(text)}`;
}
