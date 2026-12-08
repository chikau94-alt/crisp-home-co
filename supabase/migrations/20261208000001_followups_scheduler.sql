-- Calls /api/cron/follow-ups every 15 minutes. The bearer secret is generated
-- in the database and read at run time; the API compares it against the same row.
create extension if not exists pg_cron;
create extension if not exists pg_net;

insert into public.internal_settings (key, value)
values ('followup_cron_secret', encode(extensions.gen_random_bytes(32), 'hex'))
on conflict (key) do nothing;

select cron.schedule(
  'crisp-follow-ups',
  '*/15 * * * *',
  $$
  select net.http_post(
    url := 'https://www.crisphomeco.com/api/cron/follow-ups',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select value from public.internal_settings where key = 'followup_cron_secret')
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  );
  $$
);
