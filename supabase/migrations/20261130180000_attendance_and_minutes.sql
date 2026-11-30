-- Meeting attendance and meeting minutes.
--
-- Attendance
--   - One row per (meeting, member): 'present' or 'absent'.
--   - Members mark only their own attendance, for meetings they can see, from
--     creation until 7 days after the meeting ends (checked with the
--     database's now()).
--   - Admins can set, correct or clear anyone's attendance at any time.
--   - Admins (every meeting) and a meeting's organiser (their own meetings)
--     can read the full list via meeting_attendance_roster(). Everyone else
--     can read only their own answer.
--
-- Minutes
--   - Any member who can see a meeting can write minutes for it, at any time.
--     Several people can write minutes for the same meeting.
--   - Drafts are visible to their author and admins. Published minutes are
--     visible to everyone who can see the meeting.
--   - The author and admins can edit, unpublish or delete.
--   - The author is set by a trigger, never by the website.

begin;

-- Helper functions ---------------------------------------------------------
-- SECURITY DEFINER so they can read meetings/memberships regardless of the
-- caller's RLS. Each one only answers a yes/no question about the caller.

-- True if the caller can see this meeting. Mirrors the select policy on
-- public.meetings.
create or replace function public.can_see_meeting(p_meeting_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $$
  select exists (
    select 1
    from public.meetings m
    where m.id = p_meeting_id
      and (
        public.is_admin()
        or m.organizer_id = auth.uid()
        or (
          public.is_approved_member()
          and (m.audience = 'all' or m.audience = public.my_chapter())
        )
      )
  );
$$;

-- True if the caller is an approved member who organised this meeting.
create or replace function public.is_meeting_organizer(p_meeting_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $$
  select exists (
    select 1
    from public.meetings m
    where m.id = p_meeting_id
      and m.organizer_id = auth.uid()
      and public.is_approved_member()
  );
$$;

-- True until 7 days after the meeting ends, by the database's clock.
create or replace function public.attendance_is_open(p_meeting_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $$
  select exists (
    select 1
    from public.meetings m
    where m.id = p_meeting_id
      and now() <= m.ends_at + interval '7 days'
  );
$$;

revoke execute on function public.can_see_meeting(uuid) from public, anon;
revoke execute on function public.is_meeting_organizer(uuid) from public, anon;
revoke execute on function public.attendance_is_open(uuid) from public, anon;
grant execute on function public.can_see_meeting(uuid) to authenticated;
grant execute on function public.is_meeting_organizer(uuid) to authenticated;
grant execute on function public.attendance_is_open(uuid) to authenticated;

-- Attendance -------------------------------------------------------------------

create table public.meeting_attendance (
  meeting_id uuid        not null references public.meetings (id) on delete cascade,
  user_id    uuid        not null references auth.users (id) on delete cascade,
  status     text        not null check (status in ('present', 'absent')),
  updated_at timestamptz not null default now(),
  primary key (meeting_id, user_id)
);

create index meeting_attendance_user_id_idx on public.meeting_attendance (user_id);

-- Keeps updated_at accurate. The website can't set it.
create or replace function public.touch_attendance_updated_at()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger touch_attendance_updated_at
  before update on public.meeting_attendance
  for each row execute function public.touch_attendance_updated_at();

alter table public.meeting_attendance enable row level security;

create policy "Members read their own attendance; admins and organisers read all"
  on public.meeting_attendance
  for select
  to authenticated
  using (
    (user_id = (select auth.uid()) and public.can_see_meeting(meeting_id))
    or (select public.is_admin())
    or public.is_meeting_organizer(meeting_id)
  );

create policy "Members mark their own attendance while open; admins any"
  on public.meeting_attendance
  for insert
  to authenticated
  with check (
    (select public.is_admin())
    or (
      user_id = (select auth.uid())
      and (select public.is_approved_member())
      and public.can_see_meeting(meeting_id)
      and public.attendance_is_open(meeting_id)
    )
  );

create policy "Members change their own attendance while open; admins any"
  on public.meeting_attendance
  for update
  to authenticated
  using (
    (select public.is_admin())
    or (
      user_id = (select auth.uid())
      and (select public.is_approved_member())
      and public.can_see_meeting(meeting_id)
      and public.attendance_is_open(meeting_id)
    )
  )
  with check (
    (select public.is_admin())
    or (
      user_id = (select auth.uid())
      and (select public.is_approved_member())
      and public.can_see_meeting(meeting_id)
      and public.attendance_is_open(meeting_id)
    )
  );

create policy "Admins clear attendance"
  on public.meeting_attendance
  for delete
  to authenticated
  using ((select public.is_admin()));

revoke all on public.meeting_attendance from anon, authenticated;
grant select, delete on public.meeting_attendance to authenticated;
grant insert (meeting_id, user_id, status) on public.meeting_attendance to authenticated;
-- Only the answer can change. The meeting and member of a row are fixed.
grant update (status) on public.meeting_attendance to authenticated;

-- The full attendance list for one meeting: every approved member in its
-- audience, plus anyone else who answered (e.g. an admin from another
-- chapter). Returns rows only to admins and the meeting's organiser, and
-- nothing to anyone else. This is how organisers see other members' emails
-- without loosening RLS on memberships.
create or replace function public.meeting_attendance_roster(p_meeting_id uuid)
returns table (
  user_id     uuid,
  email       text,
  chapter     text,
  status      text,
  updated_at  timestamptz,
  in_audience boolean
)
language sql
stable
security definer
set search_path to ''
as $$
  with meeting as (
    select m.id, m.audience
    from public.meetings m
    where m.id = p_meeting_id
      and (public.is_admin() or public.is_meeting_organizer(m.id))
  ),
  audience_members as (
    select ms.user_id
    from public.memberships ms
    cross join meeting
    where ms.status = 'approved'
      and (meeting.audience = 'all' or ms.chapter = meeting.audience)
  ),
  responders as (
    select a.user_id
    from public.meeting_attendance a
    join meeting on a.meeting_id = meeting.id
  ),
  people as (
    select am.user_id from audience_members am
    union
    select r.user_id from responders r
  )
  select
    p.user_id,
    coalesce(ms.email, u.email::text),
    ms.chapter,
    a.status,
    a.updated_at,
    exists (select 1 from audience_members am where am.user_id = p.user_id)
  from people p
  left join public.memberships ms on ms.user_id = p.user_id
  left join auth.users u on u.id = p.user_id
  left join public.meeting_attendance a
    on a.meeting_id = p_meeting_id and a.user_id = p.user_id
  order by 2;
$$;

revoke execute on function public.meeting_attendance_roster(uuid) from public, anon;
grant execute on function public.meeting_attendance_roster(uuid) to authenticated;

-- Minutes ----------------------------------------------------------------------

create table public.meeting_minutes (
  id           uuid        primary key default gen_random_uuid(),
  meeting_id   uuid        not null references public.meetings (id) on delete cascade,
  -- Kept if the author's account is deleted. author_email still shows who wrote it.
  author_id    uuid        references auth.users (id) on delete set null,
  author_email text,
  body         text        not null check (char_length(body) between 1 and 50000),
  status       text        not null default 'draft'
                           check (status in ('draft', 'published')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  published_at timestamptz,
  constraint meeting_minutes_published_at_check
    check ((status = 'published') = (published_at is not null))
);

create index meeting_minutes_meeting_id_idx on public.meeting_minutes (meeting_id);

-- The author is always the person creating the minutes.
create or replace function public.set_minutes_author()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
begin
  new.author_id := auth.uid();
  new.author_email := (
    select email from public.memberships where user_id = auth.uid()
  );

  return new;
end;
$$;

create trigger set_minutes_author
  before insert on public.meeting_minutes
  for each row execute function public.set_minutes_author();

-- Manages updated_at and published_at so the website can't set them.
-- published_at records when the minutes were (last) published. Unpublishing
-- clears it.
create or replace function public.set_minutes_timestamps()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  if tg_op = 'INSERT' then
    new.created_at := now();
    new.updated_at := now();
    new.published_at := case when new.status = 'published' then now() end;
  else
    new.updated_at := now();
    if new.status = 'draft' then
      new.published_at := null;
    elsif old.status = 'draft' then
      new.published_at := now();
    else
      new.published_at := old.published_at;
    end if;
  end if;

  return new;
end;
$$;

create trigger set_minutes_timestamps
  before insert or update on public.meeting_minutes
  for each row execute function public.set_minutes_timestamps();

alter table public.meeting_minutes enable row level security;

create policy "Published minutes for visible meetings; drafts for author and admins"
  on public.meeting_minutes
  for select
  to authenticated
  using (
    public.can_see_meeting(meeting_id)
    and (
      status = 'published'
      or author_id = (select auth.uid())
      or (select public.is_admin())
    )
  );

create policy "Members write minutes for meetings they can see"
  on public.meeting_minutes
  for insert
  to authenticated
  with check (
    author_id = (select auth.uid())
    and (select public.is_approved_member())
    and public.can_see_meeting(meeting_id)
  );

create policy "Authors and admins edit minutes"
  on public.meeting_minutes
  for update
  to authenticated
  using (
    (select public.is_admin())
    or (
      author_id = (select auth.uid())
      and (select public.is_approved_member())
      and public.can_see_meeting(meeting_id)
    )
  )
  with check (
    (select public.is_admin())
    or (
      author_id = (select auth.uid())
      and (select public.is_approved_member())
      and public.can_see_meeting(meeting_id)
    )
  );

create policy "Authors and admins delete minutes"
  on public.meeting_minutes
  for delete
  to authenticated
  using (
    (select public.is_admin())
    or (
      author_id = (select auth.uid())
      and (select public.is_approved_member())
      and public.can_see_meeting(meeting_id)
    )
  );

revoke all on public.meeting_minutes from anon, authenticated;
grant select, delete on public.meeting_minutes to authenticated;
grant insert (meeting_id, body, status) on public.meeting_minutes to authenticated;
-- The meeting, author and timestamps of existing minutes can't be changed.
grant update (body, status) on public.meeting_minutes to authenticated;

commit;
