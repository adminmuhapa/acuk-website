-- ACUK - Supabase Schema
-- Jalankan di Supabase SQL Editor

create extension if not exists "pgcrypto";

-- =========================
-- SITE SETTINGS / PROFILE
-- =========================
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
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
  id uuid primary key default gen_random_uuid(),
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
  id uuid primary key default gen_random_uuid(),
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
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  image_url text,
  created_at timestamptz default now()
);

-- =========================
-- FASHION SHOWS
-- =========================
create table if not exists public.fashion_shows (
  id uuid primary key default gen_random_uuid(),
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
  id uuid primary key default gen_random_uuid(),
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
  id uuid primary key default gen_random_uuid(),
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
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_id uuid references public.customers(id) on delete set null,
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
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  order_code text not null,
  status text not null,
  note text,
  created_at timestamptz default now()
);

-- =========================
-- INVOICES
-- =========================
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_no text unique not null,
  order_id uuid references public.orders(id) on delete set null,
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
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid references public.invoices(id) on delete set null,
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
  id uuid primary key default gen_random_uuid(),
  receipt_no text unique not null,
  invoice_id uuid references public.invoices(id) on delete set null,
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
-- RLS (dasar)
-- Aktifkan RLS dan sesuaikan policy sesuai kebutuhan.
-- Untuk awal: public read pada konten website, write hanya authenticated.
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

-- Public read (website publik)
create policy "public read site_settings" on public.site_settings for select using (true);
create policy "public read profile" on public.profile for select using (true);
create policy "public read portfolio" on public.portfolio for select using (true);
create policy "public read gallery" on public.gallery for select using (true);
create policy "public read fashion_shows" on public.fashion_shows for select using (true);
create policy "public read services" on public.services for select using (true);

-- Tracking: izinkan baca order berdasarkan order_code (publik) - batasi kolom via API/view jika perlu
create policy "public read orders by code" on public.orders for select using (true);
create policy "public read order_progress" on public.order_progress for select using (true);

-- Admin (authenticated) full access
create policy "admin all site_settings" on public.site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all profile" on public.profile for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all portfolio" on public.portfolio for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all gallery" on public.gallery for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all fashion_shows" on public.fashion_shows for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all services" on public.services for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all customers" on public.customers for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all orders" on public.orders for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all order_progress" on public.order_progress for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all invoices" on public.invoices for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all payments" on public.payments for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all receipts" on public.receipts for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Seed default settings
insert into public.site_settings (brand, tagline, whatsapp, email, instagram, address, about_short)
values ('ACUK', 'Elegance, Crafted for You', '6281234567890', 'hello@acuk.id', '@acuk.studio', 'Indonesia',
'ACUK adalah fashion designer yang menghadirkan busana custom dengan sentuhan elegan, feminin, dan personal.')
on conflict do nothing;
