-- Longrich Shop : schéma Supabase complémentaire.
-- À exécuter dans Supabase > SQL Editor, après sauvegarde de la base.
-- Ce script crée les tables si elles n'existent pas et active les règles RLS.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  description text not null default '',
  price numeric(12,2) not null default 0 check (price >= 0),
  image_url text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  delivery_address text not null,
  items jsonb not null default '[]'::jsonb,
  total_amount numeric(12,2) not null default 0 check (total_amount >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin'))
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

-- Fonction sécurisée pour vérifier le rôle sans boucle de politiques RLS.
create or replace function public.is_longrich_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_longrich_admin() from public;
grant execute on function public.is_longrich_admin() to authenticated;

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.user_roles enable row level security;

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products"
on public.products for select
to anon, authenticated
using (active = true or public.is_longrich_admin());

drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products"
on public.products for all
to authenticated
using (public.is_longrich_admin())
with check (public.is_longrich_admin());

drop policy if exists "Customers can submit orders" on public.orders;
create policy "Customers can submit orders"
on public.orders for insert
to anon, authenticated
with check (
  length(trim(customer_name)) between 2 and 120
  and length(trim(phone)) between 6 and 30
  and length(trim(delivery_address)) between 3 and 500
  and jsonb_typeof(items) = 'array'
);

drop policy if exists "Admins read and manage orders" on public.orders;
create policy "Admins read and manage orders"
on public.orders for all
to authenticated
using (public.is_longrich_admin())
with check (public.is_longrich_admin());

drop policy if exists "Users read own admin role" on public.user_roles;
create policy "Users read own admin role"
on public.user_roles for select
to authenticated
using (user_id = auth.uid() or public.is_longrich_admin());

-- IMPORTANT :
-- 1) Crée d'abord le compte administrateur dans Supabase Authentication.
-- 2) Remplace USER_UUID par l'UUID de cet utilisateur, puis exécute :
-- insert into public.user_roles (user_id, role)
-- values ('USER_UUID', 'admin')
-- on conflict (user_id) do update set role = excluded.role;
-- Ne jamais placer la clé service_role dans le code React ou dans un fichier VITE_*.
