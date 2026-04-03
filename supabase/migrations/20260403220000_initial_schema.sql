create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'user_role') then
    create type public.user_role as enum ('customer', 'support', 'admin');
  end if;

  if not exists (select 1 from pg_type where typname = 'game_status') then
    create type public.game_status as enum ('draft', 'active', 'paused', 'archived');
  end if;

  if not exists (select 1 from pg_type where typname = 'field_type') then
    create type public.field_type as enum ('text', 'number', 'email', 'phone', 'select');
  end if;

  if not exists (select 1 from pg_type where typname = 'product_status') then
    create type public.product_status as enum ('draft', 'active', 'hidden', 'archived');
  end if;

  if not exists (select 1 from pg_type where typname = 'order_status') then
    create type public.order_status as enum (
      'created',
      'awaiting_payment',
      'paid',
      'payment_failed',
      'fulfillment_pending',
      'supplier_processing',
      'fulfilled',
      'partially_fulfilled',
      'failed',
      'manual_review',
      'refunded',
      'canceled'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'payment_provider') then
    create type public.payment_provider as enum ('uzum', 'octo', 'click', 'wallet');
  end if;

  if not exists (select 1 from pg_type where typname = 'payment_status') then
    create type public.payment_status as enum (
      'created',
      'pending',
      'authorized',
      'succeeded',
      'failed',
      'canceled',
      'refunded'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'supplier_provider') then
    create type public.supplier_provider as enum ('buypin', 'unipin', 'manual');
  end if;

  if not exists (select 1 from pg_type where typname = 'fulfillment_status') then
    create type public.fulfillment_status as enum (
      'pending',
      'processing',
      'succeeded',
      'partial',
      'failed',
      'manual_review',
      'canceled'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'promo_type') then
    create type public.promo_type as enum ('flat', 'percent');
  end if;

  if not exists (select 1 from pg_type where typname = 'wallet_transaction_type') then
    create type public.wallet_transaction_type as enum ('credit', 'debit', 'hold', 'release', 'refund');
  end if;

  if not exists (select 1 from pg_type where typname = 'ticket_status') then
    create type public.ticket_status as enum ('open', 'pending', 'resolved', 'closed');
  end if;

  if not exists (select 1 from pg_type where typname = 'ticket_priority') then
    create type public.ticket_priority as enum ('low', 'medium', 'high', 'urgent');
  end if;
end
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.generate_order_number()
returns text
language sql
as $$
  select 'OBI-' || to_char(timezone('utc', now()), 'YYMMDD') || '-' || upper(substr(encode(gen_random_bytes(5), 'hex'), 1, 10));
$$;

create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text unique,
  full_name text,
  phone text,
  avatar_url text,
  region text not null default 'UZ',
  role public.user_role not null default 'customer',
  is_active boolean not null default true,
  marketing_opt_in boolean not null default false,
  preferred_language text not null default 'en',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_name text,
  description text,
  category text not null default 'mobile',
  logo_url text,
  banner_url text,
  accent_color text,
  tags text[] not null default '{}',
  supported_regions text[] not null default '{UZ}',
  delivery_time_min_minutes integer not null default 1,
  delivery_time_max_minutes integer not null default 10,
  is_featured boolean not null default false,
  sort_order integer not null default 100,
  seo_title text,
  seo_description text,
  faq jsonb not null default '[]'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  status public.game_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.game_fields (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.games (id) on delete cascade,
  field_key text not null,
  label text not null,
  placeholder text,
  help_text text,
  field_type public.field_type not null default 'text',
  is_required boolean not null default true,
  is_sensitive boolean not null default false,
  min_length integer,
  max_length integer,
  validation_regex text,
  input_mode text,
  options jsonb not null default '[]'::jsonb,
  section_key text not null default 'account',
  sort_order integer not null default 100,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (game_id, field_key)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.games (id) on delete cascade,
  sku text not null unique,
  slug text not null unique,
  name text not null,
  subtitle text,
  face_value numeric(12, 2) not null default 0,
  bonus_value numeric(12, 2) not null default 0,
  base_price numeric(12, 2) not null,
  sale_price numeric(12, 2) not null,
  currency text not null default 'UZS',
  stock_status text not null default 'ready',
  promo_badge text,
  delivery_estimate_label text,
  provider_notes text,
  is_popular boolean not null default false,
  sort_order integer not null default 100,
  metadata jsonb not null default '{}'::jsonb,
  status public.product_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint products_prices_positive check (base_price >= 0 and sale_price >= 0)
);

create table if not exists public.supplier_products (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  supplier public.supplier_provider not null,
  supplier_sku text not null,
  supplier_product_name text,
  priority integer not null default 10,
  fallback_order integer not null default 10,
  cost_price numeric(12, 2) not null default 0,
  is_active boolean not null default true,
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (product_id, supplier)
);

create table if not exists public.promo_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  description text,
  promo_type public.promo_type not null,
  amount numeric(12, 2) not null,
  scope text not null default 'global',
  game_id uuid references public.games (id) on delete set null,
  product_id uuid references public.products (id) on delete set null,
  minimum_order_amount numeric(12, 2) not null default 0,
  max_redemptions integer,
  per_user_limit integer not null default 1,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint promo_codes_amount_positive check (amount > 0)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default public.generate_order_number(),
  user_id uuid references public.users (id) on delete set null,
  game_id uuid not null references public.games (id) on delete restrict,
  product_id uuid not null references public.products (id) on delete restrict,
  promo_id uuid references public.promo_codes (id) on delete set null,
  order_status public.order_status not null default 'created',
  payment_status public.payment_status not null default 'created',
  fulfillment_status public.fulfillment_status not null default 'pending',
  payment_provider public.payment_provider,
  supplier public.supplier_provider,
  currency text not null default 'UZS',
  subtotal_amount numeric(12, 2) not null default 0,
  fee_amount numeric(12, 2) not null default 0,
  discount_amount numeric(12, 2) not null default 0,
  wallet_amount numeric(12, 2) not null default 0,
  total_amount numeric(12, 2) not null default 0,
  client_request_key text not null unique,
  payment_provider_ref text,
  supplier_ref text,
  customer_email text,
  customer_phone text,
  promo_code text,
  account_payload jsonb not null default '{}'::jsonb,
  normalized_account_display jsonb not null default '{}'::jsonb,
  notes text,
  manual_review_reason text,
  failure_code text,
  failure_message text,
  paid_at timestamptz,
  fulfilled_at timestamptz,
  canceled_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint orders_amounts_positive check (
    subtotal_amount >= 0 and
    fee_amount >= 0 and
    discount_amount >= 0 and
    wallet_amount >= 0 and
    total_amount >= 0
  )
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete restrict,
  quantity integer not null default 1,
  unit_price numeric(12, 2) not null,
  total_price numeric(12, 2) not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  constraint order_items_quantity_positive check (quantity > 0)
);

create table if not exists public.payment_provider_configs (
  id uuid primary key default gen_random_uuid(),
  provider public.payment_provider not null unique,
  is_enabled boolean not null default true,
  sandbox_mode boolean not null default true,
  fee_percent numeric(8, 4) not null default 0,
  fee_fixed numeric(12, 2) not null default 0,
  health_status text not null default 'healthy',
  config jsonb not null default '{}'::jsonb,
  last_checked_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  provider public.payment_provider not null,
  idempotency_key text not null,
  checkout_session_id text,
  provider_transaction_id text,
  provider_payment_url text,
  amount numeric(12, 2) not null,
  currency text not null default 'UZS',
  status public.payment_status not null default 'created',
  verified_signature boolean not null default false,
  request_payload jsonb not null default '{}'::jsonb,
  response_payload jsonb not null default '{}'::jsonb,
  webhook_payload jsonb not null default '{}'::jsonb,
  failure_code text,
  failure_message text,
  processed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (provider, idempotency_key)
);

create table if not exists public.supplier_configs (
  id uuid primary key default gen_random_uuid(),
  supplier public.supplier_provider not null unique,
  is_enabled boolean not null default true,
  priority integer not null default 10,
  health_status text not null default 'healthy',
  rate_limit_per_minute integer,
  config jsonb not null default '{}'::jsonb,
  last_checked_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.fulfillment_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  supplier public.supplier_provider not null,
  supplier_event_type text not null default 'create',
  supplier_order_id text,
  supplier_status text,
  normalized_status public.fulfillment_status not null default 'pending',
  retry_count integer not null default 0,
  is_terminal boolean not null default false,
  manual_action_required boolean not null default false,
  request_payload jsonb not null default '{}'::jsonb,
  response_payload jsonb not null default '{}'::jsonb,
  webhook_payload jsonb not null default '{}'::jsonb,
  failure_code text,
  failure_message text,
  next_retry_at timestamptz,
  processed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.user_wallets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users (id) on delete cascade,
  currency text not null default 'UZS',
  balance numeric(12, 2) not null default 0,
  hold_balance numeric(12, 2) not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint wallets_positive_balances check (balance >= 0 and hold_balance >= 0)
);

create table if not exists public.wallet_transactions (
  id uuid primary key default gen_random_uuid(),
  wallet_id uuid not null references public.user_wallets (id) on delete cascade,
  order_id uuid references public.orders (id) on delete set null,
  transaction_type public.wallet_transaction_type not null,
  amount numeric(12, 2) not null,
  balance_after numeric(12, 2) not null,
  status text not null default 'completed',
  description text,
  provider_reference text,
  idempotency_key text unique,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.promo_redemptions (
  id uuid primary key default gen_random_uuid(),
  promo_id uuid not null references public.promo_codes (id) on delete cascade,
  order_id uuid not null unique references public.orders (id) on delete cascade,
  user_id uuid references public.users (id) on delete set null,
  code text not null,
  discount_amount numeric(12, 2) not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users (id) on delete set null,
  order_id uuid references public.orders (id) on delete set null,
  subject text not null,
  message text not null,
  channel text not null default 'web',
  status public.ticket_status not null default 'open',
  priority public.ticket_priority not null default 'medium',
  assigned_to uuid references public.users (id) on delete set null,
  attachments jsonb not null default '[]'::jsonb,
  resolution_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text not null unique,
  value jsonb not null default '{}'::jsonb,
  description text,
  is_public boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.saved_player_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  game_id uuid not null references public.games (id) on delete cascade,
  label text not null,
  account_payload jsonb not null default '{}'::jsonb,
  is_default boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, game_id, label)
);

create table if not exists public.favorite_games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  game_id uuid not null references public.games (id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, game_id)
);

create table if not exists public.integration_logs (
  id uuid primary key default gen_random_uuid(),
  integration_type text not null,
  provider_key text not null,
  direction text not null,
  reference_id text,
  order_id uuid references public.orders (id) on delete set null,
  success boolean not null default true,
  status_code integer,
  request_headers jsonb not null default '{}'::jsonb,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists payment_transactions_provider_transaction_id_idx
  on public.payment_transactions (provider, provider_transaction_id)
  where provider_transaction_id is not null;

create unique index if not exists fulfillment_events_supplier_order_id_idx
  on public.fulfillment_events (supplier, supplier_order_id)
  where supplier_order_id is not null;

create index if not exists games_status_sort_idx on public.games (status, sort_order);
create index if not exists products_game_status_sort_idx on public.products (game_id, status, sort_order);
create index if not exists game_fields_game_sort_idx on public.game_fields (game_id, sort_order);
create index if not exists supplier_products_product_priority_idx on public.supplier_products (product_id, is_active, priority);
create index if not exists orders_user_created_idx on public.orders (user_id, created_at desc);
create index if not exists orders_status_created_idx on public.orders (order_status, payment_status, fulfillment_status, created_at desc);
create index if not exists orders_client_request_idx on public.orders (client_request_key);
create index if not exists payment_transactions_order_created_idx on public.payment_transactions (order_id, created_at desc);
create index if not exists fulfillment_events_order_created_idx on public.fulfillment_events (order_id, created_at desc);
create index if not exists wallet_transactions_wallet_created_idx on public.wallet_transactions (wallet_id, created_at desc);
create index if not exists support_tickets_status_priority_idx on public.support_tickets (status, priority, created_at desc);
create index if not exists integration_logs_provider_created_idx on public.integration_logs (provider_key, created_at desc);
create index if not exists promo_codes_active_window_idx on public.promo_codes (is_active, starts_at, ends_at);

create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select role::text from public.users where id = auth.uid()), 'anonymous');
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.current_user_role() = 'admin';
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(coalesce(new.email, ''), '@', 1))
  )
  on conflict (id) do update
  set email = excluded.email,
      full_name = coalesce(excluded.full_name, public.users.full_name);

  insert into public.user_wallets (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_auth_user();

drop trigger if exists trg_users_updated_at on public.users;
create trigger trg_users_updated_at before update on public.users
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_games_updated_at on public.games;
create trigger trg_games_updated_at before update on public.games
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_game_fields_updated_at on public.game_fields;
create trigger trg_game_fields_updated_at before update on public.game_fields
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at before update on public.products
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_supplier_products_updated_at on public.supplier_products;
create trigger trg_supplier_products_updated_at before update on public.supplier_products
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_promo_codes_updated_at on public.promo_codes;
create trigger trg_promo_codes_updated_at before update on public.promo_codes
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at before update on public.orders
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_payment_provider_configs_updated_at on public.payment_provider_configs;
create trigger trg_payment_provider_configs_updated_at before update on public.payment_provider_configs
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_payment_transactions_updated_at on public.payment_transactions;
create trigger trg_payment_transactions_updated_at before update on public.payment_transactions
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_supplier_configs_updated_at on public.supplier_configs;
create trigger trg_supplier_configs_updated_at before update on public.supplier_configs
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_user_wallets_updated_at on public.user_wallets;
create trigger trg_user_wallets_updated_at before update on public.user_wallets
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_support_tickets_updated_at on public.support_tickets;
create trigger trg_support_tickets_updated_at before update on public.support_tickets
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at before update on public.site_settings
for each row execute procedure public.set_updated_at();

drop trigger if exists trg_saved_player_accounts_updated_at on public.saved_player_accounts;
create trigger trg_saved_player_accounts_updated_at before update on public.saved_player_accounts
for each row execute procedure public.set_updated_at();

alter table public.users enable row level security;
alter table public.games enable row level security;
alter table public.game_fields enable row level security;
alter table public.products enable row level security;
alter table public.supplier_products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_provider_configs enable row level security;
alter table public.payment_transactions enable row level security;
alter table public.supplier_configs enable row level security;
alter table public.fulfillment_events enable row level security;
alter table public.user_wallets enable row level security;
alter table public.wallet_transactions enable row level security;
alter table public.promo_codes enable row level security;
alter table public.promo_redemptions enable row level security;
alter table public.support_tickets enable row level security;
alter table public.site_settings enable row level security;
alter table public.saved_player_accounts enable row level security;
alter table public.favorite_games enable row level security;
alter table public.integration_logs enable row level security;

create policy "public can read active games"
  on public.games
  for select
  using (status = 'active' or public.is_admin());

create policy "public can read game fields for active games"
  on public.game_fields
  for select
  using (
    exists (
      select 1
      from public.games
      where games.id = game_fields.game_id
        and (games.status = 'active' or public.is_admin())
    )
  );

create policy "public can read active products"
  on public.products
  for select
  using (
    status = 'active'
    or public.is_admin()
  );

create policy "admins can manage catalog tables"
  on public.games
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins can manage game fields"
  on public.game_fields
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins can manage products"
  on public.products
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins can manage supplier products"
  on public.supplier_products
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "public can read active promos"
  on public.promo_codes
  for select
  using (is_active = true or public.is_admin());

create policy "admins manage promo codes"
  on public.promo_codes
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "public can read public site settings"
  on public.site_settings
  for select
  using (is_public = true or public.is_admin());

create policy "admins manage site settings"
  on public.site_settings
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "users can read own profile"
  on public.users
  for select
  using (auth.uid() = id or public.is_admin());

create policy "users can update own profile"
  on public.users
  for update
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

create policy "admins can insert users"
  on public.users
  for insert
  with check (public.is_admin());

create policy "users can read own orders"
  on public.orders
  for select
  using (auth.uid() = user_id or public.is_admin());

create policy "service or admins manage orders"
  on public.orders
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "users can read own order items"
  on public.order_items
  for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
        and (orders.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "admins manage order items"
  on public.order_items
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "users can read own payments"
  on public.payment_transactions
  for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = payment_transactions.order_id
        and (orders.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "admins manage payments"
  on public.payment_transactions
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins manage payment configs"
  on public.payment_provider_configs
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins manage supplier configs"
  on public.supplier_configs
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "users can read own fulfillment"
  on public.fulfillment_events
  for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = fulfillment_events.order_id
        and (orders.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "admins manage fulfillment events"
  on public.fulfillment_events
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "users can read own wallet"
  on public.user_wallets
  for select
  using (user_id = auth.uid() or public.is_admin());

create policy "admins manage wallets"
  on public.user_wallets
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "users can read own wallet transactions"
  on public.wallet_transactions
  for select
  using (
    exists (
      select 1 from public.user_wallets
      where user_wallets.id = wallet_transactions.wallet_id
        and (user_wallets.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "admins manage wallet transactions"
  on public.wallet_transactions
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "users can read own promo redemptions"
  on public.promo_redemptions
  for select
  using (user_id = auth.uid() or public.is_admin());

create policy "admins manage promo redemptions"
  on public.promo_redemptions
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "users can read own support tickets"
  on public.support_tickets
  for select
  using (user_id = auth.uid() or public.is_admin());

create policy "users can create support tickets"
  on public.support_tickets
  for insert
  with check (user_id = auth.uid() or public.is_admin());

create policy "users can update own pending tickets"
  on public.support_tickets
  for update
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

create policy "users manage saved player accounts"
  on public.saved_player_accounts
  for all
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

create policy "users manage favorite games"
  on public.favorite_games
  for all
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

create policy "admins manage integration logs"
  on public.integration_logs
  for all
  using (public.is_admin())
  with check (public.is_admin());
