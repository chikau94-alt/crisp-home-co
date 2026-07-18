-- Core schema for a new client project.
-- Business-agnostic: no cleaning-only column names or hardcoded city/state.
-- Pricing tiers, add-on prices, and copy live in config/site.config.ts —
-- this schema only stores what was selected/charged, never the rules.

-- ── People ────────────────────────────────────────────────────────────────────

create table public.customers (
  id                        uuid primary key default gen_random_uuid(),
  name                      text not null,
  email                     text not null,
  phone                     text not null,
  stripe_customer_id        text,
  stripe_payment_method_id  text,
  created_at                timestamptz not null default now()
);

create table public.addresses (
  id           uuid primary key default gen_random_uuid(),
  customer_id  uuid not null references public.customers(id),
  street       text not null,
  city         text not null,
  state        text not null,
  zip          text,
  notes        text,
  created_at   timestamptz not null default now()
);

create table public.cleaners (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  phone       text,
  email       text,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

-- ── Bookings ──────────────────────────────────────────────────────────────────
-- size_band / frequency are free text — their valid values are whatever
-- ids are defined in config/site.config.ts, validated at the app layer
-- (server actions recalculate price from config on every booking).

create table public.bookings (
  id                        uuid primary key default gen_random_uuid(),
  customer_id               uuid not null references public.customers(id),
  address_id                uuid not null references public.addresses(id),
  cleaner_id                uuid references public.cleaners(id),
  size_band                 text not null,
  frequency                 text not null,
  status                    text not null default 'pending'
                              check (status in ('pending','confirmed','completed','cancelled')),
  scheduled_date             date not null,
  arrival_window             text not null,
  neighborhood               text,
  first_visit_price          numeric,
  recurring_price             numeric,
  one_time_price              numeric,
  stripe_payment_intent_id    text,
  payment_status              text default 'pending',
  promo_code                  text,
  discount_percent            integer,
  referral_code               text,
  review_requested_at         timestamptz,
  abandoned_email_sent_at     timestamptz,
  created_at                  timestamptz not null default now()
);

-- Generic toggle/add-on rows: 'pets', 'heavy', 'oven', or any client-specific
-- key (e.g. 'large_yard' for lawn care). modifier_key is free text so a new
-- client's add-ons never need a schema change — just a config edit.
create table public.booking_modifiers (
  id            uuid primary key default gen_random_uuid(),
  booking_id    uuid not null references public.bookings(id),
  modifier_key  text not null,
  quantity      integer not null default 1 check (quantity > 0),
  unit_price    numeric not null,
  created_at    timestamptz not null default now()
);

create table public.booking_photos (
  id             uuid primary key default gen_random_uuid(),
  booking_id     uuid not null references public.bookings(id),
  storage_path   text not null,
  uploaded_at    timestamptz default now()
);

-- ── Marketing ─────────────────────────────────────────────────────────────────

create table public.promo_codes (
  id                uuid primary key default gen_random_uuid(),
  code              text not null unique,
  discount_percent  integer not null check (discount_percent between 1 and 100),
  flat_discount     integer default 0,
  active            boolean not null default true,
  expires_at        timestamptz,
  created_at        timestamptz default now()
);

create table public.referrals (
  id                    uuid primary key default gen_random_uuid(),
  referrer_email        text not null,
  referrer_name         text not null,
  referral_code         text not null unique,
  referred_email        text,
  referred_booking_id   uuid references public.bookings(id),
  referrer_rewarded_at  timestamptz,
  created_at            timestamptz default now()
);

-- One row per area/neighborhood landing page, tracking the scarcity counter
-- shown on that page. slug values are whatever areas the client serves.
create table public.neighborhood_campaigns (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null unique,
  slots_remaining   integer not null default 5,
  created_at        timestamptz default now()
);

create table public.testimonials (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  neighborhood  text not null,
  quote         text not null,
  stars         integer not null default 5 check (stars between 1 and 5),
  created_at    timestamptz default now()
);

-- ── Leads (free-quote form) ────────────────────────────────────────────────────

create table public.leads (
  id                  uuid primary key default gen_random_uuid(),
  name                text not null,
  email               text not null,
  phone               text not null,
  size_band           text,
  service_type        text,
  message             text,
  preferred_contact   text default 'either'
                        check (preferred_contact in ('phone','text','email','either')),
  source              text default 'quote_form',
  status              text not null default 'new'
                        check (status in ('new','contacted','converted','lost')),
  contacted_at        timestamptz,
  converted_at        timestamptz,
  notes               text,
  created_at          timestamptz not null default now()
);

create index leads_status_idx on public.leads (status);
create index leads_created_at_idx on public.leads (created_at desc);
