# Database (Supabase)

`migrations/` holds the SQL that builds the database, oldest first. File names start with a timestamp so they sort in the order they must run. This is the same naming the Supabase CLI uses, so the CLI can take over later.

## Rules

- **Every database change goes into a new migration file.** Never edit a file that has already been applied. Add a new one instead.
- To apply a migration by hand, paste it into the Supabase dashboard's **SQL Editor** and run it.
- `20261129000000_memberships.sql` records the original hand-made setup. It is already live in the current project, so don't run it there.

## How approval works

1. A user signs up and picks a chapter. The `on_auth_user_created` trigger inserts a `memberships` row with `status = 'pending'` and that chapter.
2. The portal (`src/app/portal/layout.tsx`) lets in only users whose row has `status = 'approved'`.
3. Members can read only their own row (Row Level Security), so they can't approve themselves.
4. Approved members with `role = 'admin'` can see everyone on **Portal → Administration**, approve them, and set or change their chapter. **Remove** sets a member back to `pending`.
5. Through the website, only `status` and `chapter` can be changed, and only by admins. Roles are changed in the SQL Editor:

   ```sql
   update public.memberships set role = 'admin' where email = 'someone@forward-college.eu';
   ```

## How meetings work

- Each meeting has an `audience`: `all`, `lisbon`, `paris` or `berlin`.
- Members see `all` meetings plus their own chapter's. Admins see everything.
- Any approved member can create a meeting. Only its organiser or an admin can edit or delete it.
- The organiser is filled in by the `set_meeting_organizer` trigger, so nobody can create a meeting in someone else's name.

To fully delete a test account, delete it in **Authentication → Users**. Its membership row is removed automatically. Deleting only the `memberships` row leaves a login with no membership: that person gets stuck on "awaiting approval" and can't sign up again.
