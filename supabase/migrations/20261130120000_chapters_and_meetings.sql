-- Chapters and meetings.
--
-- 1. Each membership has a chapter: lisbon, paris or berlin. It's chosen at
--    sign-up. Only admins can change it afterwards.
-- 2. Meetings have an audience: 'all' or one chapter.
--    - Members see 'all' meetings plus their own chapter's.
--    - Admins see every meeting.
--    - Any approved member can organise a meeting for any audience.
--    - Organisers and admins can edit or delete it.

begin;

-- 1. Chapters -----------------------------------------------------------------

alter table public.memberships
  add column chapter text
  constraint memberships_chapter_check
  check (chapter in ('lisbon', 'paris', 'berlin'));

-- The sign-up form sends the chosen chapter as user metadata. Users can
-- supply any metadata, so only known chapters are accepted. Anything else is
-- stored as null for an admin to fill in.
create or replace function public.create_pending_membership()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
declare
  requested_chapter text := lower(new.raw_user_meta_data ->> 'chapter');
begin
  insert into public.memberships (user_id, email, status, chapter)
  values (
    new.id,
    new.email,
    'pending',
    case
      when requested_chapter in ('lisbon', 'paris', 'berlin')
        then requested_chapter
    end
  );

  return new;
end;
$$;

-- Admins (via the existing "Admins can update memberships" policy) can now
-- change chapter as well as status.
grant update (chapter) on public.memberships to authenticated;

-- 2. Helper functions ---------------------------------------------------------
-- SECURITY DEFINER so policies on other tables can check membership without
-- being blocked by the memberships table's own RLS.

create or replace function public.is_approved_member()
returns boolean
language sql
stable
security definer
set search_path to ''
as $$
  select exists (
    select 1
    from public.memberships
    where user_id = (select auth.uid())
      and status = 'approved'
  );
$$;

create or replace function public.my_chapter()
returns text
language sql
stable
security definer
set search_path to ''
as $$
  select chapter
  from public.memberships
  where user_id = (select auth.uid())
    and status = 'approved';
$$;

revoke execute on function public.is_approved_member() from public, anon;
revoke execute on function public.my_chapter() from public, anon;
grant execute on function public.is_approved_member() to authenticated;
grant execute on function public.my_chapter() to authenticated;

-- 3. Meetings -----------------------------------------------------------------

create table public.meetings (
  id              uuid        primary key default gen_random_uuid(),
  title           text        not null
                              check (char_length(title) between 1 and 200),
  description     text        check (char_length(description) <= 5000),
  audience        text        not null
                              check (audience in ('all', 'lisbon', 'paris', 'berlin')),
  starts_at       timestamptz not null,
  ends_at         timestamptz not null,
  -- The time zone the meeting was planned in. Times are shown in it.
  timezone        text        not null
                              check (timezone in ('Europe/Lisbon', 'Europe/Paris', 'Europe/Berlin')),
  location        text        check (char_length(location) <= 300),
  organizer_id    uuid        references auth.users (id) on delete set null,
  organizer_email text,
  created_at      timestamptz not null default now(),
  constraint meetings_ends_after_start check (ends_at > starts_at)
);

create index meetings_starts_at_idx on public.meetings (starts_at);

-- The organiser is always the person creating the meeting. It's set here,
-- not by the website, so nobody can create a meeting in someone else's name.
create or replace function public.set_meeting_organizer()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
begin
  new.organizer_id := auth.uid();
  new.organizer_email := (
    select email from public.memberships where user_id = auth.uid()
  );

  return new;
end;
$$;

create trigger set_meeting_organizer
  before insert on public.meetings
  for each row execute function public.set_meeting_organizer();

-- Row Level Security ----------------------------------------------------------

alter table public.meetings enable row level security;

create policy "Members see meetings for all or their chapter"
  on public.meetings
  for select
  to authenticated
  using (
    (select public.is_admin())
    or organizer_id = (select auth.uid())
    or (
      (select public.is_approved_member())
      and (audience = 'all' or audience = (select public.my_chapter()))
    )
  );

create policy "Approved members can organise meetings"
  on public.meetings
  for insert
  to authenticated
  with check ((select public.is_approved_member()));

create policy "Organisers and admins can edit meetings"
  on public.meetings
  for update
  to authenticated
  using (
    (select public.is_admin())
    or (organizer_id = (select auth.uid()) and (select public.is_approved_member()))
  )
  with check (
    (select public.is_admin())
    or (organizer_id = (select auth.uid()) and (select public.is_approved_member()))
  );

create policy "Organisers and admins can delete meetings"
  on public.meetings
  for delete
  to authenticated
  using (
    (select public.is_admin())
    or (organizer_id = (select auth.uid()) and (select public.is_approved_member()))
  );

-- Permissions -------------------------------------------------------------------
-- Signed-out visitors get nothing. Members can only write the meeting details,
-- never the organiser or ids.

revoke all on public.meetings from anon, authenticated;

grant select, delete on public.meetings to authenticated;

grant insert (title, description, audience, starts_at, ends_at, timezone, location)
  on public.meetings to authenticated;

grant update (title, description, audience, starts_at, ends_at, timezone, location)
  on public.meetings to authenticated;

commit;
