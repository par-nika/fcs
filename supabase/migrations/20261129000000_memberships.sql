-- Membership approval: one row per user, created automatically on sign-up.
--
-- This file records the setup that was originally created by hand in the
-- Supabase dashboard (captured 2026-11-29). It has already been applied to the
-- existing project, so do NOT run it there again. Use it to rebuild the setup
-- in a fresh Supabase project.

-- Table ---------------------------------------------------------------------

create table public.memberships (
  user_id    uuid        not null primary key
                         references auth.users (id) on delete cascade,
  email      text        not null,
  status     text        not null default 'pending'
                         constraint memberships_status_check
                         check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- Row Level Security --------------------------------------------------------
-- Members may read only their own row. There are deliberately no insert,
-- update or delete policies, so members cannot create or approve themselves.

alter table public.memberships enable row level security;

create policy "Members can read their own membership"
  on public.memberships
  for select
  to authenticated
  using (user_id = (select auth.uid()));

-- NOTE: the dashboard reports "custom Data API permissions" on this table
-- (non-default grants to the anon/authenticated roles). Those grants are not
-- yet captured here.

-- Automatic membership on sign-up --------------------------------------------

create or replace function public.create_pending_membership()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
begin
  insert into public.memberships (user_id, email, status)
  values (new.id, new.email, 'pending');

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_pending_membership();
