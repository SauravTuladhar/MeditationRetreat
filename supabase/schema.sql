-- Run once in the Supabase SQL editor before swapping the app over to
-- Supabase-backed storage (see docs/ARCHITECTURE.md "Storage adapter").
--
-- Two generic tables hold every CMS collection/settings doc as jsonb
-- instead of one Postgres table per collection, so adding/changing a
-- field in lib/types.ts never needs a migration here.

create table if not exists cms_collections (
  collection text not null,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (collection, id)
);

create table if not exists cms_settings (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table cms_collections enable row level security;
alter table cms_settings enable row level security;

-- Intentionally no policies: the app only ever talks to these tables
-- using the service_role key (server-side only, bypasses RLS). Access
-- control is enforced in the app itself via requireAdmin() on every
-- admin API route, same as the JSON-file storage it replaces.

-- Admin accounts (replaces the single shared ADMIN_PASSWORD). password_hash
-- is "<salt>:<derivedHex>" from lib/auth/passwords.ts (Node's scrypt, no
-- external dependency). Create the first row with scripts/create-admin-user.mjs.
create table if not exists admin_users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  role text not null check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

alter table admin_users enable row level security;
-- No policies here either, same reasoning as above.
