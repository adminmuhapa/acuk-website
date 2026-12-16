-- ACUK - Hardening RLS
-- Jalankan di Supabase SQL Editor. Aman dijalankan ulang.
-- Membatasi akses tulis/admin hanya untuk akun admin (email di bawah),
-- sehingga user baru yang mendaftar lewat signup publik tidak bisa mengubah data.

do $$
declare t text;
begin
  foreach t in array array[
    'site_settings','profile','portfolio','gallery','fashion_shows','services',
    'customers','orders','order_progress','invoices','payments','receipts'
  ]
  loop
    execute format('drop policy if exists "admin all" on public.%I', t);
    execute format(
      'create policy "admin all" on public.%I for all to authenticated using (lower(auth.jwt() ->> ''email'') = ''acukcolection@gmail.com'') with check (lower(auth.jwt() ->> ''email'') = ''acukcolection@gmail.com'')',
      t
    );
  end loop;
end $$;

-- Storage: upload/ubah/hapus media hanya oleh admin
drop policy if exists "acuk media auth insert" on storage.objects;
create policy "acuk media auth insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'acuk-media' and lower(auth.jwt() ->> 'email') = 'acukcolection@gmail.com');

drop policy if exists "acuk media auth update" on storage.objects;
create policy "acuk media auth update" on storage.objects
  for update to authenticated
  using (bucket_id = 'acuk-media' and lower(auth.jwt() ->> 'email') = 'acukcolection@gmail.com')
  with check (bucket_id = 'acuk-media' and lower(auth.jwt() ->> 'email') = 'acukcolection@gmail.com');

drop policy if exists "acuk media auth delete" on storage.objects;
create policy "acuk media auth delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'acuk-media' and lower(auth.jwt() ->> 'email') = 'acukcolection@gmail.com');
