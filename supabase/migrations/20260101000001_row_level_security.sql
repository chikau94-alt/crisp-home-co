-- Lock every table down by default. The app only ever talks to Supabase
-- through the service-role key on the server (see src/lib/supabase/admin.ts),
-- which bypasses RLS entirely — so these policies exist purely to make sure
-- the public anon key (used by the browser) can never read or write anything
-- except the two tables that are genuinely public marketing content.

alter table public.customers             enable row level security;
alter table public.addresses             enable row level security;
alter table public.cleaners              enable row level security;
alter table public.bookings              enable row level security;
alter table public.booking_modifiers     enable row level security;
alter table public.booking_photos        enable row level security;
alter table public.promo_codes           enable row level security;
alter table public.referrals             enable row level security;
alter table public.neighborhood_campaigns enable row level security;
alter table public.testimonials          enable row level security;
alter table public.leads                 enable row level security;

-- neighborhood_campaigns and testimonials are rendered on public area pages —
-- allow anonymous read access; everything else stays fully server-only.
create policy "Public read neighborhood_campaigns" on public.neighborhood_campaigns
  for select to anon, authenticated using (true);

create policy "Public read testimonials" on public.testimonials
  for select to anon, authenticated using (true);

-- storage bucket for booking completion photos
insert into storage.buckets (id, name, public)
values ('booking-photos', 'booking-photos', false)
on conflict (id) do nothing;
