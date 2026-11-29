# Database (Supabase)

`migrations/` holds the SQL that builds the database, oldest first. File names start with a timestamp so they sort in the order they must run. This is the same naming the Supabase CLI uses, so the CLI can take over later.

## Rules

- **Every database change goes into a new migration file.** Never edit a file that has already been applied. Add a new one instead.
- To apply a migration by hand, paste it into the Supabase dashboard's **SQL Editor** and run it.
- `20261129000000_memberships.sql` records the original hand-made setup. It is already live in the current project, so don't run it there.

## How approval works

1. A user signs up. The `on_auth_user_created` trigger inserts a `memberships` row with `status = 'pending'`.
2. The portal (`src/app/portal/layout.tsx`) lets in only users whose row has `status = 'approved'`.
3. Members can read only their own row (Row Level Security), so they can't approve themselves.
4. Approved members with `role = 'admin'` can see everyone on **Portal → Administration** and approve them. **Remove** sets a member back to `pending`.
5. Through the website, only `status` can be changed. Roles are changed in the SQL Editor:

   ```sql
   update public.memberships set role = 'admin' where email = 'someone@forward-college.eu';
   ```

To fully delete a test account, delete it in **Authentication → Users**. Its membership row is removed automatically. Deleting only the `memberships` row leaves a login with no membership: that person gets stuck on "awaiting approval" and can't sign up again.
