export type PortfolioItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  image_url: string;
  year?: string;
  featured?: boolean;
};

export type GalleryItem = {
  id: string;
  title: string;
  image_url: string;
  category: string;
};

export type FashionShow = {
  id: string;
  title: string;
  event: string;
  location: string;
  date: string;
  description: string;
  image_url: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  price_note: string;
  icon: string;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  notes?: string;
  created_at: string;
};

export type OrderStatus =
  | "Pesanan diterima"
  | "Konsultasi desain"
  | "Pengukuran"
  | "Proses desain"
  | "Proses penjahitan"
  | "Finishing"
  | "Quality control"
  | "Selesai"
  | "Diserahkan kepada customer";

export const ORDER_STATUSES: OrderStatus[] = [
  "Pesanan diterima",
  "Konsultasi desain",
  "Pengukuran",
  "Proses desain",
  "Proses penjahitan",
  "Finishing",
  "Quality control",
  "Selesai",
  "Diserahkan kepada customer",
];

export type Order = {
  id: string;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  service: string;
  description: string;
  status: OrderStatus;
  progress: number; // 0-100
  total: number;
  paid: number;
  estimated_done?: string;
  created_at: string;
};

export type OrderProgress = {
  id: string;
  order_code: string;
  status: OrderStatus;
  note: string;
  created_at: string;
};

export type Invoice = {
  id: string;
  invoice_no: string;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  paid: number;
  status: "Belum Lunas" | "Lunas";
  issued_at: string;
  due_at?: string;
  notes?: string;
};

export type Receipt = {
  id: string;
  receipt_no: string;
  invoice_no: string;
  order_code: string;
  customer_name: string;
  amount: number;
  method: string;
  paid_at: string;
  notes?: string;
};

// Pemasukan manual / offline (tabel payments).
export type Payment = {
  id: string;
  order_code?: string; // referensi opsional (no. order / nama customer)
  amount: number;
  method: string;
  paid_at: string; // YYYY-MM-DD
  notes: string; // keterangan / sumber pemasukan
};

export type SiteSettings = {
  brand: string;
  tagline: string;
  whatsapp: string;
  email: string;
  instagram: string;
  address: string;
  about_short: string;
  about_story: string;
};
