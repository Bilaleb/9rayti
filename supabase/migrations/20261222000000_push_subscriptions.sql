-- Web Push subscriptions for daily study reminders.
-- Guest devices are identified by a random install id. Only server routes
-- using the Supabase service role key can read or write this table.

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  endpoint text not null unique,
  p256dh text not null,
  auth_key text not null,
  install_id text not null,
  lang text not null default 'fr' check (lang in ('fr', 'ar')),
  time text not null default '19:00' check (time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  timezone text not null default 'Africa/Casablanca',
  enabled boolean not null default true,
  last_sent_on date,
  last_attempt_on date,
  attempts_today integer not null default 0,
  failure_count integer not null default 0,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists push_subscriptions_enabled_idx
  on public.push_subscriptions (id)
  where enabled = true;

alter table public.push_subscriptions enable row level security;

-- No public policies: anon and authenticated clients must go through the API.
revoke all on table public.push_subscriptions from anon, authenticated;
