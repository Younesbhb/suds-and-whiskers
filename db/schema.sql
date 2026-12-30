create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  -- Random id kept in the visitor's browser: demo visitors only see their own rows.
  visitor_id uuid not null,
  is_sample boolean not null default false,
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'declined')),
  customer_name text not null,
  phone text not null,
  notes text not null default '',
  day date not null,
  period text not null,
  -- Pets are always read together with their booking, so one column is enough.
  pets jsonb not null,
  -- Scrambled address, only used to limit how many requests one person can send.
  ip_hash text,
  created_at timestamptz not null default now()
);

create index if not exists bookings_visitor_id_idx on bookings (visitor_id);
create index if not exists bookings_created_at_idx on bookings (created_at);
