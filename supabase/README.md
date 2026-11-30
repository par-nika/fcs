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

## How attendance works

- Table `meeting_attendance`: one row per (meeting, member), `status` is `present` or `absent`. Rows are removed when the meeting or the member's account is deleted.
- Members mark **only their own** attendance, for meetings they can see (`can_see_meeting()`), from when the meeting is created until **7 days after it ends** (`attendance_is_open()`, using the database's `now()`). Choosing "Absent" before the meeting counts as sending apologies.
- Members read only their own answer. Admins (every meeting) and the meeting's organiser (their own meetings) can read everyone's.
- **Admins** can set, correct or clear (delete) anyone's attendance at any time, including after marking closes. Organisers can only view.
- Only `status` can be updated. A row's meeting and member never change, and `updated_at` is set by a trigger.
- The full list comes from `meeting_attendance_roster(meeting_id)`: every approved member in the meeting's audience, plus anyone else who answered. It returns rows only to admins and that meeting's organiser, and nothing to anyone else. RLS on `memberships` is unchanged.

## How minutes work

- Table `meeting_minutes`: any number of sets of minutes per meeting, each with one author. `body` is Markdown (up to 50,000 characters), and `status` is `draft` or `published`.
- Any member who can see a meeting can write minutes for it, at any time.
- **Drafts** are visible only to their author and admins. **Published** minutes are visible to everyone who can see the meeting.
- The author and admins can edit (including after publishing), unpublish, or delete.
- `author_id` and `author_email` are set by the `set_minutes_author` trigger, never by the website. If the author's account is deleted, the minutes stay (`author_id` becomes null) and `author_email` still shows who wrote them.
- `created_at`, `updated_at` and `published_at` are set by the `set_minutes_timestamps` trigger. `published_at` is when the minutes were last published, and unpublishing clears it. The site shows "Last edited" when `updated_at` is later than `published_at`.
- Minutes are deleted when their meeting is deleted.

To fully delete a test account, delete it in **Authentication → Users**. Its membership row is removed automatically. Deleting only the `memberships` row leaves a login with no membership: that person gets stuck on "awaiting approval" and can't sign up again.
