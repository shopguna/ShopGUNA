-- Run this whole file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Accessories',
  price numeric(10,2),
  price_label text,
  description text default '',
  image_url text,
  tag text default 'HANDMADE',
  stock integer not null default 0 check (stock >= 0),
  variants jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text default 'Website enquiry',
  customer_phone text,
  status text not null default 'new',
  source text default 'website',
  items jsonb not null default '[]'::jsonb,
  notes text,
  created_at timestamptz not null default now()
);
-- Admin access is controlled by app_metadata.role = 'admin'. Set this in Supabase Auth for your own user.
create or replace function public.is_shopguna_admin() returns boolean language sql stable as $$
  select coalesce(auth.jwt()->'app_metadata'->>'role','') = 'admin';
$$;
alter table public.products enable row level security;
alter table public.orders enable row level security;
drop policy if exists "Published products are public" on public.products;
create policy "Published products are public" on public.products for select using (is_published = true or public.is_shopguna_admin());
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all to authenticated using (public.is_shopguna_admin()) with check (public.is_shopguna_admin());
drop policy if exists "Anyone can create website enquiries" on public.orders;
create policy "Anyone can create website enquiries" on public.orders for insert to anon, authenticated with check (true);
drop policy if exists "Admins read and update orders" on public.orders;
create policy "Admins read and update orders" on public.orders for all to authenticated using (public.is_shopguna_admin()) with check (public.is_shopguna_admin());
-- Public image bucket; only admins may upload or delete files.
insert into storage.buckets (id,name,public) values ('product-images','product-images',true) on conflict (id) do nothing;
drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images" on storage.objects for select using (bucket_id='product-images');
drop policy if exists "Admins upload product images" on storage.objects;
create policy "Admins upload product images" on storage.objects for insert to authenticated with check (bucket_id='product-images' and public.is_shopguna_admin());
drop policy if exists "Admins update product images" on storage.objects;
create policy "Admins update product images" on storage.objects for update to authenticated using (bucket_id='product-images' and public.is_shopguna_admin()) with check (bucket_id='product-images' and public.is_shopguna_admin());
drop policy if exists "Admins delete product images" on storage.objects;
create policy "Admins delete product images" on storage.objects for delete to authenticated using (bucket_id='product-images' and public.is_shopguna_admin());
