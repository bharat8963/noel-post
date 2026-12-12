create table public.cards (
  id text primary key check (id ~ '^[A-Za-z0-9_-]{12}$'),
  recipient text not null check (char_length(recipient) between 1 and 40),
  sender text not null check (char_length(sender) between 1 and 40),
  message text not null check (char_length(message) between 1 and 280),
  template text not null check (template in ('evergreen','velvet','starlight','ivory')),
  created_at timestamptz not null default now()
);
-- RLS on with no policies: only the server's service-role key can read or write
alter table public.cards enable row level security;
