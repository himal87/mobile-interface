-- Private contact-form submissions.
-- Browser clients must never be able to read or write messages directly.
-- The contact-message Edge Function uses the server-side service role only.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  first_name text not null check (char_length(btrim(first_name)) between 1 and 60),
  last_name text not null check (char_length(btrim(last_name)) between 1 and 60),
  email text not null check (char_length(btrim(email)) between 6 and 160),
  topic text not null check (topic in (
    'General question',
    'Website feedback',
    'Technical issue',
    'Privacy request',
    'Content report',
    'Business or partnership',
    'Other'
  )),
  message text not null check (char_length(btrim(message)) between 10 and 4000),
  ip_hash text not null,
  email_status text not null default 'pending'
    check (email_status in ('pending','sent','failed')),
  email_error text,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_ip_created_idx
  on public.contact_messages (ip_hash, created_at desc);

alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from public, anon, authenticated;
grant all on public.contact_messages to service_role;

comment on table public.contact_messages is
  'Private website contact-form messages. Accessible only through the server-side contact-message Edge Function.';
