-- ACUK - Supabase Schema
-- Jalankan di Supabase SQL Editor (aman dijalankan ulang)

create extension if not exists "pgcrypto";

-- =========================
-- SITE SETTINGS / PROFILE
-- =========================
create table if not exists public.site_settings (
  id text primary key default gen_random_uuid()::text,
  brand text not null default 'ACUK',
  tagline text,
  whatsapp text,
  email text,
  instagram text,
  address text,
  about_short text,
  about_story text,
  updated_at timestamptz default now()
);

create table if not exists public.profile (
  id text primary key default gen_random_uuid()::text,
  name text not null default 'ACUK',
  title text,
  bio text,
  story text,
  photo_url text,
  updated_at timestamptz default now()
);

-- =========================
-- PORTFOLIO
-- =========================
create table if not exists public.portfolio (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  category text,
  description text,
  image_url text,
  year text,
  featured boolean default false,
  created_at timestamptz default now()
);

-- =========================
-- GALLERY
-- =========================
create table if not exists public.gallery (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  category text,
  image_url text,
  created_at timestamptz default now()
);

-- =========================
-- FASHION SHOWS
-- =========================
create table if not exists public.fashion_shows (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  event text,
  location text,
  date date,
  description text,
  image_url text,
  created_at timestamptz default now()
);

-- =========================
-- SERVICES
-- =========================
create table if not exists public.services (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  description text,
  price_note text,
  icon text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- =========================
-- CUSTOMERS
-- =========================
create table if not exists public.customers (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  phone text,
  email text,
  address text,
  notes text,
  created_at timestamptz default now()
);

-- =========================
-- ORDERS
-- =========================
create table if not exists public.orders (
  id text primary key default gen_random_uuid()::text,
  order_code text unique not null,
  customer_id text references public.customers(id) on delete set null,
  customer_name text not null,
  customer_phone text,
  service text,
  description text,
  status text not null default 'Pesanan diterima',
  progress int not null default 0 check (progress >= 0 and progress <= 100),
  total numeric(12,2) default 0,
  paid numeric(12,2) default 0,
  estimated_done date,
  created_at timestamptz default now()
);

-- =========================
-- ORDER PROGRESS / TIMELINE
-- =========================
create table if not exists public.order_progress (
  id text primary key default gen_random_uuid()::text,
  order_id text references public.orders(id) on delete cascade,
  order_code text not null,
  status text not null,
  note text,
  created_at timestamptz default now()
);

-- =========================
-- INVOICES
-- =========================
create table if not exists public.invoices (
  id text primary key default gen_random_uuid()::text,
  invoice_no text unique not null,
  order_id text references public.orders(id) on delete set null,
  order_code text,
  customer_name text not null,
  customer_phone text,
  items jsonb not null default '[]'::jsonb,
  total numeric(12,2) default 0,
  paid numeric(12,2) default 0,
  status text not null default 'Belum Lunas',
  issued_at date default current_date,
  due_at date,
  notes text,
  created_at timestamptz default now()
);

-- =========================
-- PAYMENTS
-- =========================
create table if not exists public.payments (
  id text primary key default gen_random_uuid()::text,
  invoice_id text references public.invoices(id) on delete set null,
  order_code text,
  amount numeric(12,2) not null default 0,
  method text,
  paid_at timestamptz default now(),
  notes text,
  created_at timestamptz default now()
);

-- =========================
-- RECEIPTS
-- =========================
create table if not exists public.receipts (
  id text primary key default gen_random_uuid()::text,
  receipt_no text unique not null,
  invoice_id text references public.invoices(id) on delete set null,
  invoice_no text,
  order_code text,
  customer_name text not null,
  amount numeric(12,2) not null default 0,
  method text,
  paid_at date default current_date,
  notes text,
  created_at timestamptz default now()
);

-- =========================
-- RLS
-- =========================
alter table public.site_settings enable row level security;
alter table public.profile enable row level security;
alter table public.portfolio enable row level security;
alter table public.gallery enable row level security;
alter table public.fashion_shows enable row level security;
alter table public.services enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_progress enable row level security;
alter table public.invoices enable row level security;
alter table public.payments enable row level security;
alter table public.receipts enable row level security;

-- Public read (konten website publik)
drop policy if exists "public read site_settings" on public.site_settings;
create policy "public read site_settings" on public.site_settings for select using (true);
drop policy if exists "public read profile" on public.profile;
create policy "public read profile" on public.profile for select using (true);
drop policy if exists "public read portfolio" on public.portfolio;
create policy "public read portfolio" on public.portfolio for select using (true);
drop policy if exists "public read gallery" on public.gallery;
create policy "public read gallery" on public.gallery for select using (true);
drop policy if exists "public read fashion_shows" on public.fashion_shows;
create policy "public read fashion_shows" on public.fashion_shows for select using (true);
drop policy if exists "public read services" on public.services;
create policy "public read services" on public.services for select using (true);

-- Table grants (RLS tetap membatasi baris)
grant select on public.site_settings, public.profile, public.portfolio, public.gallery, public.fashion_shows, public.services to anon, authenticated;
grant select, insert, update, delete on public.site_settings, public.profile, public.portfolio, public.gallery, public.fashion_shows, public.services to authenticated;
grant select, insert, update, delete on public.customers, public.orders, public.order_progress, public.invoices, public.payments, public.receipts to authenticated;

-- Admin full access: hanya user authenticated dengan email admin terdaftar.
-- Ganti email di bawah bila akun admin berganti.
do $$
declare t text;
begin
  foreach t in array array['site_settings','profile','portfolio','gallery','fashion_shows','services','customers','orders','order_progress','invoices','payments','receipts']
  loop
    execute format('drop policy if exists "admin all" on public.%I', t);
    execute format('create policy "admin all" on public.%I for all to authenticated using (lower(auth.jwt() ->> ''email'') = ''acukcolection@gmail.com'') with check (lower(auth.jwt() ->> ''email'') = ''acukcolection@gmail.com'')', t);
  end loop;
end $$;

-- =========================
-- TRACKING (publik, hanya berdasarkan kode order)
-- Data pribadi (no HP) tidak dikembalikan.
-- =========================
create or replace function public.track_order(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  o public.orders%rowtype;
  prog jsonb;
begin
  select * into o from public.orders where lower(order_code) = lower(trim(p_code)) limit 1;
  if not found then
    return null;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
      'id', id, 'order_code', order_code, 'status', status, 'note', note, 'created_at', created_at
    ) order by created_at asc), '[]'::jsonb)
    into prog
    from public.order_progress
    where order_code = o.order_code;

  return jsonb_build_object(
    'order', jsonb_build_object(
      'id', o.id,
      'order_code', o.order_code,
      'customer_name', o.customer_name,
      'service', o.service,
      'description', o.description,
      'status', o.status,
      'progress', o.progress,
      'total', o.total,
      'paid', o.paid,
      'estimated_done', o.estimated_done,
      'created_at', o.created_at
    ),
    'progress', prog
  );
end;
$$;

grant execute on function public.track_order(text) to anon, authenticated;

-- =========================
-- SEED DATA (demo awal, tidak menimpa data yang sudah ada)
-- =========================
insert into public.site_settings (id, brand, tagline, whatsapp, email, instagram, address, about_short, about_story)
values ('default', 'ACUK', 'Show Your Personality Your Fashion Choice', '6289655375984', 'acukcolection@gmail.com', '@acukcollection', 'Indonesia',
'ACUK adalah fashion designer yang menghadirkan busana custom dengan sentuhan elegan, berkarakter, dan mewah untuk setiap momen berharga Anda.',
'Berawal dari kecintaan pada detail dan keindahan kain, ACUK hadir untuk mewujudkan busana yang bukan hanya indah dipandang, tetapi juga mencerminkan karakter pemakainya.

Setiap karya dibuat dengan proses yang teliti — mulai dari konsultasi desain, pemilihan bahan, hingga jahitan akhir. Bagi ACUK, busana adalah cara untuk merayakan kepercayaan diri dan keanggunan yang berkarakter.

Dari busana sehari-hari hingga gaun untuk momen spesial, ACUK berkomitmen menghadirkan hasil yang rapi, nyaman, dan berkesan.')
on conflict (id) do nothing;

insert into public.portfolio (id, name, category, description, image_url, year, featured) values
('p1', 'Rose Evening Gown', 'Evening Wear', 'Gaun malam dengan siluet anggun, detail drapery lembut, dan sentuhan warna rose yang feminin.', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop', '2026', true),
('p2', 'Modern Kebaya', 'Traditional', 'Kebaya modern dengan potongan bersih dan detail payet halus untuk tampilan elegan yang timeless.', 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop', '2025', true),
('p3', 'Blush Bridal Look', 'Bridal', 'Busana pengantin bernuansa blush dengan detail renda dan siluet yang lembut dan romantis.', 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1200&auto=format&fit=crop', '2025', true),
('p4', 'Linen Day Dress', 'Casual', 'Dress kasual berbahan linen dengan potongan nyaman untuk tampilan effortless yang tetap rapi.', 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1200&auto=format&fit=crop', '2026', false),
('p5', 'Statement Cape Set', 'Custom', 'Set busana custom dengan cape dramatis, dirancang untuk tampil percaya diri di acara spesial.', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop', '2025', false),
('p6', 'Lavender Silk Tunic', 'Casual', 'Tunik ungu lembut dengan detail minimalis, cocok untuk gaya elegan sehari-hari.', 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop', '2026', false)
on conflict (id) do nothing;

insert into public.gallery (id, title, category, image_url) values
('g1', 'Detail Jahitan', 'Detail', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop'),
('g2', 'Proses Desain', 'Behind the Scene', 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop'),
('g3', 'Pemilihan Kain', 'Behind the Scene', 'https://images.unsplash.com/photo-1528459061998-56fd57ad86e3?q=80&w=1200&auto=format&fit=crop'),
('g4', 'Evening Collection', 'Collection', 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop'),
('g5', 'Fitting Session', 'Behind the Scene', 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=1200&auto=format&fit=crop'),
('g6', 'Final Look', 'Collection', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop')
on conflict (id) do nothing;

insert into public.fashion_shows (id, title, event, location, date, description, image_url) values
('fs1', 'Bloom in Elegance', 'Local Fashion Showcase', 'Payakumbuh, Sumatera Barat', '2025-11-15', 'Menampilkan koleksi busana feminin dengan palet warna ungu lembut dan netral gelap, menonjolkan siluet anggun dan detail handmade.', 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop'),
('fs2', 'Heritage Reimagined', 'Fashion Design Competition', 'Padang, Sumatera Barat', '2024-08-20', 'Interpretasi modern busana tradisional dengan sentuhan kontemporer, memadukan warisan budaya dan gaya masa kini.', 'https://images.unsplash.com/photo-1537832816519-689ad163238b?q=80&w=1200&auto=format&fit=crop')
on conflict (id) do nothing;

insert into public.services (id, name, description, price_note, icon, sort_order) values
('s1', 'Custom Design', 'Rancang busana dari nol sesuai keinginan, bentuk tubuh, dan momen spesial Anda.', 'Mulai dari konsultasi', 'sparkles', 1),
('s2', 'Tailoring / Jahit', 'Jasa jahit dengan hasil rapi dan presisi, dari busana harian hingga busana acara.', 'Harga menyesuaikan desain', 'scissors', 2),
('s3', 'Kebaya & Busana Tradisional', 'Pembuatan kebaya dan busana tradisional dengan sentuhan modern yang elegan.', 'Harga menyesuaikan bahan', 'flower', 3),
('s4', 'Bridal & Party Dress', 'Gaun pengantin dan pesta yang dibuat khusus untuk membuat momen Anda tak terlupakan.', 'By consultation', 'heart', 4),
('s5', 'Alteration / Permak', 'Perbaikan dan penyesuaian ukuran busana agar pas dan nyaman dipakai.', 'Mulai dari Rp50.000', 'ruler', 5),
('s6', 'Fashion Consultation', 'Konsultasi gaya, pilihan kain, dan desain yang paling cocok untuk Anda.', 'Gratis via WhatsApp', 'message', 6)
on conflict (id) do nothing;

insert into public.customers (id, name, phone, email, address, created_at) values
('c1', 'Nadia Putri', '081234567801', 'nadia@email.com', 'Payakumbuh', '2026-03-01'),
('c2', 'Rani Amalia', '081234567802', 'rani@email.com', 'Bukittinggi', '2026-03-15'),
('c3', 'Siti Rahma', '081234567803', 'siti@email.com', 'Padang', '2026-04-02')
on conflict (id) do nothing;

insert into public.orders (id, order_code, customer_name, customer_phone, service, description, status, progress, total, paid, estimated_done, created_at) values
('o1', 'ACK-2026-001', 'Nadia Putri', '081234567801', 'Bridal & Party Dress', 'Gaun pesta warna dusty lilac, bahan satin + tile, detail payet.', 'Proses penjahitan', 60, 2500000, 1500000, '2026-04-25', '2026-04-01'),
('o2', 'ACK-2026-002', 'Rani Amalia', '081234567802', 'Kebaya & Busana Tradisional', 'Kebaya modern warna putih, bordir motif elegan.', 'Konsultasi desain', 15, 1800000, 500000, '2026-05-10', '2026-04-10'),
('o3', 'ACK-2026-003', 'Siti Rahma', '081234567803', 'Custom Design', 'Dress casual linen warna cream, potongan A-line.', 'Selesai', 100, 750000, 750000, '2026-04-12', '2026-03-28')
on conflict (id) do nothing;

insert into public.order_progress (id, order_code, status, note, created_at) values
('op1', 'ACK-2026-001', 'Pesanan diterima', 'Pesanan masuk dan dicatat.', '2026-04-01T09:00:00'),
('op2', 'ACK-2026-001', 'Konsultasi desain', 'Diskusi model dan referensi gaun.', '2026-04-02T10:00:00'),
('op3', 'ACK-2026-001', 'Pengukuran', 'Pengukuran detail selesai.', '2026-04-03T14:00:00'),
('op4', 'ACK-2026-001', 'Proses desain', 'Sketsa final disetujui customer.', '2026-04-05T11:00:00'),
('op5', 'ACK-2026-001', 'Proses penjahitan', 'Sedang dalam tahap jahit.', '2026-04-10T09:30:00'),
('op6', 'ACK-2026-002', 'Pesanan diterima', 'Pesanan masuk.', '2026-04-10T08:00:00'),
('op7', 'ACK-2026-002', 'Konsultasi desain', 'Menentukan model bordir.', '2026-04-11T13:00:00'),
('op8', 'ACK-2026-003', 'Pesanan diterima', 'Pesanan masuk.', '2026-03-28T09:00:00'),
('op9', 'ACK-2026-003', 'Konsultasi desain', 'Selesai konsultasi.', '2026-03-29T10:00:00'),
('op10', 'ACK-2026-003', 'Pengukuran', 'Pengukuran selesai.', '2026-03-29T15:00:00'),
('op11', 'ACK-2026-003', 'Proses desain', 'Pola selesai.', '2026-03-30T09:00:00'),
('op12', 'ACK-2026-003', 'Proses penjahitan', 'Proses jahit.', '2026-04-02T09:00:00'),
('op13', 'ACK-2026-003', 'Finishing', 'Finishing rapi.', '2026-04-10T09:00:00'),
('op14', 'ACK-2026-003', 'Quality control', 'Lolos QC.', '2026-04-11T09:00:00'),
('op15', 'ACK-2026-003', 'Selesai', 'Siap diambil.', '2026-04-12T09:00:00')
on conflict (id) do nothing;

insert into public.invoices (id, invoice_no, order_code, customer_name, customer_phone, items, total, paid, status, issued_at, due_at, notes) values
('inv1', 'INV-2026-001', 'ACK-2026-001', 'Nadia Putri', '081234567801', '[{"name":"Gaun pesta custom (satin + tile + payet)","qty":1,"price":2500000}]'::jsonb, 2500000, 1500000, 'Belum Lunas', '2026-04-01', '2026-04-25', 'DP 60% diterima. Pelunasan saat pengambilan.'),
('inv2', 'INV-2026-002', 'ACK-2026-002', 'Rani Amalia', '081234567802', '[{"name":"Kebaya modern bordir motif elegan","qty":1,"price":1800000}]'::jsonb, 1800000, 500000, 'Belum Lunas', '2026-04-10', '2026-05-10', 'DP awal diterima.'),
('inv3', 'INV-2026-003', 'ACK-2026-003', 'Siti Rahma', '081234567803', '[{"name":"Dress casual linen A-line","qty":1,"price":750000}]'::jsonb, 750000, 750000, 'Lunas', '2026-03-28', '2026-04-12', 'Lunas.')
on conflict (id) do nothing;

insert into public.receipts (id, receipt_no, invoice_no, order_code, customer_name, amount, method, paid_at, notes) values
('r1', 'KWT-2026-001', 'INV-2026-001', 'ACK-2026-001', 'Nadia Putri', 1500000, 'Transfer Bank', '2026-04-01', 'DP 60%'),
('r2', 'KWT-2026-002', 'INV-2026-002', 'ACK-2026-002', 'Rani Amalia', 500000, 'Transfer Bank', '2026-04-10', 'DP awal'),
('r3', 'KWT-2026-003', 'INV-2026-003', 'ACK-2026-003', 'Siti Rahma', 750000, 'Tunai', '2026-04-12', 'Pelunasan')
on conflict (id) do nothing;

-- =========================
-- STORAGE (upload gambar dari admin)
-- =========================
insert into storage.buckets (id, name, public)
values ('acuk-media', 'acuk-media', true)
on conflict (id) do update set public = true;

drop policy if exists "acuk media public read" on storage.objects;
create policy "acuk media public read" on storage.objects for select using (bucket_id = 'acuk-media');

drop policy if exists "acuk media auth insert" on storage.objects;
create policy "acuk media auth insert" on storage.objects for insert to authenticated with check (bucket_id = 'acuk-media' and lower(auth.jwt() ->> 'email') = 'acukcolection@gmail.com');

drop policy if exists "acuk media auth update" on storage.objects;
create policy "acuk media auth update" on storage.objects for update to authenticated using (bucket_id = 'acuk-media' and lower(auth.jwt() ->> 'email') = 'acukcolection@gmail.com') with check (bucket_id = 'acuk-media' and lower(auth.jwt() ->> 'email') = 'acukcolection@gmail.com');

drop policy if exists "acuk media auth delete" on storage.objects;
create policy "acuk media auth delete" on storage.objects for delete to authenticated using (bucket_id = 'acuk-media' and lower(auth.jwt() ->> 'email') = 'acukcolection@gmail.com');
