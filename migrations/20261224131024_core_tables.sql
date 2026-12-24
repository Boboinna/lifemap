-- core tables
--
-- Write your SQL in this file before you apply or deploy it. A file that holds
-- only comments is still recorded as applied, and adding SQL to it afterwards
-- fails with a checksum mismatch.
--
-- Example: a table that each signed-in user can read and write only their own
-- rows of. Uncomment it and change the names, or replace it.
-- - A new table has no grants, so Data API requests to it fail with
--   permission denied until you grant a role.
-- - Keep row level security on, with a policy for each operation that you
--   grant. Grant anon only what signed-out visitors may read or write.
--
-- create table public.notes (
--   id       bigint generated always as identity primary key,
--   owner_id text not null default auth.uid(),
--   body     text not null
-- );
-- create index notes_owner_idx on public.notes (owner_id);
-- alter table public.notes enable row level security;
--
-- create policy "notes_select_own" on public.notes for select
--   to authenticated using ((select auth.uid()) = owner_id);
-- create policy "notes_insert_own" on public.notes for insert
--   to authenticated with check ((select auth.uid()) = owner_id);
-- create policy "notes_update_own" on public.notes for update
--   to authenticated using ((select auth.uid()) = owner_id)
--   with check ((select auth.uid()) = owner_id);
-- create policy "notes_delete_own" on public.notes for delete
--   to authenticated using ((select auth.uid()) = owner_id);
--
-- grant select, insert, update, delete on public.notes to authenticated;

create table public.profiles (
  id text primary key default auth.uid() references auth."user"(id) on delete cascade,
  name text,
  avatar_url text
);

create table public.boards (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null default auth.uid() references auth."user"(id) on delete cascade,
  name text not null,
  template text,
  created_at timestamptz not null default now()
);

create table public.board_members (
  board_id uuid references public.boards(id) on delete cascade,
  user_id text references auth."user"(id) on delete cascade,
  role text not null check (role in ('contributor','viewer')),
  primary key (board_id, user_id)
);

create table public.memories (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null default auth.uid() references auth."user"(id) on delete cascade,
  board_id uuid references public.boards(id) on delete set null,
  title text not null,
  body text,
  happened_on date,
  place_name text,
  lat double precision check (lat between -90 and 90),
  lng double precision check (lng between -180 and 180),
  image_key text,
  created_at timestamptz not null default now()
);

create schema if not exists private;

create function private.member_board_ids(write_only boolean default false)
returns setof uuid language sql stable security definer set search_path = '' as $$
  select board_id from public.board_members
  where user_id = auth.uid() and (not write_only or role = 'contributor')
$$;
grant usage on schema private to authenticated;
grant execute on function private.member_board_ids(boolean) to authenticated;

alter table public.profiles enable row level security;
alter table public.boards enable row level security;
alter table public.board_members enable row level security;
alter table public.memories enable row level security;

create policy own_profile on public.profiles for all to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy board_read on public.boards for select to authenticated
  using (owner_id = (select auth.uid()) or id in (select private.member_board_ids()));
create policy board_owner on public.boards for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

create policy member_read on public.board_members for select to authenticated
  using (user_id = (select auth.uid())
    or board_id in (select id from public.boards where owner_id = (select auth.uid())));
create policy member_remove on public.board_members for delete to authenticated
  using (user_id = (select auth.uid())
    or board_id in (select id from public.boards where owner_id = (select auth.uid())));

create policy memory_read on public.memories for select to authenticated
  using (owner_id = (select auth.uid())
    or board_id in (select id from public.boards));
create policy memory_insert on public.memories for insert to authenticated
  with check (owner_id = (select auth.uid()) and (board_id is null
    or board_id in (select id from public.boards where owner_id = (select auth.uid()))
    or board_id in (select private.member_board_ids(true))));
create policy memory_update on public.memories for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()) and (board_id is null
    or board_id in (select id from public.boards where owner_id = (select auth.uid()))
    or board_id in (select private.member_board_ids(true))));
create policy memory_delete on public.memories for delete to authenticated
  using (owner_id = (select auth.uid()));

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.boards, public.memories to authenticated;
grant select, delete on public.board_members to authenticated;