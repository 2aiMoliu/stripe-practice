-- Tables mirroring Stripe objects for a subscription SaaS.
-- All client writes go through Stripe webhooks using the service role key.

create table if not exists public.customers (
  id uuid primary key references auth.users (id) on delete cascade,
  stripe_customer_id text unique
);

create table if not exists public.products (
  id text primary key,
  active boolean not null default false,
  name text,
  description text,
  image text,
  metadata jsonb,
  created timestamptz,
  modified timestamptz
);

create table if not exists public.prices (
  id text primary key,
  product_id text not null references public.products (id) on delete cascade,
  active boolean not null default false,
  description text,
  unit_amount bigint,
  currency text,
  type text,
  interval text,
  interval_count integer,
  trial_period_days integer,
  metadata jsonb,
  created timestamptz,
  modified timestamptz
);

create index if not exists prices_product_id_idx on public.prices (product_id);

create table if not exists public.subscriptions (
  id text primary key,
  user_id uuid not null references public.customers (id) on delete cascade,
  metadata jsonb,
  status text,
  price_id text references public.prices (id),
  quantity integer,
  cancel_at_period_end boolean not null default false,
  created timestamptz not null default timezone('utc', now()),
  current_period_start timestamptz not null default timezone('utc', now()),
  current_period_end timestamptz not null default timezone('utc', now()),
  ended_at timestamptz,
  trial_start timestamptz,
  trial_end timestamptz,
  canceled_at timestamptz
);

create index if not exists subscriptions_user_id_idx on public.subscriptions (user_id);
create index if not exists subscriptions_status_idx on public.subscriptions (status);

-- Row Level Security: users read only their own billing data.
alter table public.customers enable row level security;
alter table public.products enable row level security;
alter table public.prices enable row level security;
alter table public.subscriptions enable row level security;

drop policy if exists "Customers can view own record" on public.customers;
create policy "Customers can view own record"
  on public.customers for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Authenticated users can view products" on public.products;
create policy "Authenticated users can view products"
  on public.products for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can view prices" on public.prices;
create policy "Authenticated users can view prices"
  on public.prices for select
  to authenticated
  using (true);

drop policy if exists "Subscribers can view own subscriptions" on public.subscriptions;
create policy "Subscribers can view own subscriptions"
  on public.subscriptions for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Create a customers row for every new auth user.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.customers (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
