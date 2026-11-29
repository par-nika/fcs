-- Admins and approvals.
--
-- 1. Membership status is only 'pending' or 'approved' (drops 'rejected').
-- 2. Adds a role column: 'member' (default) or 'admin'.
-- 3. Approved admins can read every membership and change `status`.
--    Members can still only read their own row.
-- 4. Through the website, only the `status` column can ever be changed.
--    Roles are changed only here, in the SQL Editor.

begin;

-- 1. Status: pending or approved only -----------------------------------------

update public.memberships
set status = 'pending'
where status not in ('pending', 'approved');

alter table public.memberships
  drop constraint memberships_status_check;

alter table public.memberships
  add constraint memberships_status_check
  check (status in ('pending', 'approved'));

-- 2. Role ---------------------------------------------------------------------

alter table public.memberships
  add column role text not null default 'member'
  constraint memberships_role_check check (role in ('member', 'admin'));

-- 3. Admin check and policies -------------------------------------------------

-- True if the current user is an approved admin. SECURITY DEFINER lets it
-- read memberships without going through RLS. A policy on memberships that
-- queried memberships directly would recurse.
create or replace function public.is_admin()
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
      and role = 'admin'
      and status = 'approved'
  );
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create policy "Admins can read all memberships"
  on public.memberships
  for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can update memberships"
  on public.memberships
  for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- 4. Column permissions -------------------------------------------------------
-- Rows are created only by the sign-up trigger, and "remove" sets the status
-- back to 'pending', so nobody needs insert or delete through the API. Update
-- is limited to the status column, so even an admin can't change roles, emails
-- or user ids from the website.

revoke insert, update, delete on public.memberships from anon, authenticated;
grant update (status) on public.memberships to authenticated;

commit;
