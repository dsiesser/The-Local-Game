-- Apply only to an isolated test database first. Existing tlg_rounds RLS must restrict updates to commissioners.
alter table public.tlg_rounds add column if not exists group_games jsonb not null default '{}'::jsonb;
