-- Follow-up sequences, rebooking nudge, email opt-outs, and a DB-driven
-- scheduler (pg_cron + pg_net) that calls /api/cron/follow-ups every 15 min.

alter table public.leads    add column if not exists followup_stage    smallint not null default 0;
alter table public.leads    add column if not exists followup_last_at  timestamptz;
alter table public.bookings add column if not exists followup_stage    smallint not null default 0;
alter table public.bookings add column if not exists rebook_nudge_sent_at timestamptz;

-- Anyone who opts out never gets a follow-up or marketing email again.
create table if not exists public.email_optouts (
  email       text primary key,
  created_at  timestamptz not null default now()
);
alter table public.email_optouts enable row level security;

-- Private settings, readable only by the service role (no policies).
create table if not exists public.internal_settings (
  key    text primary key,
  value  text not null
);
alter table public.internal_settings enable row level security;

-- Existing abandoned-email sends count as stage 1
update public.bookings set followup_stage = 1 where abandoned_email_sent_at is not null and followup_stage = 0;
