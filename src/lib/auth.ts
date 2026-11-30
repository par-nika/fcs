import { cache } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import type { Chapter } from "@/lib/chapters";

export type MembershipStatus = "pending" | "approved";
export type MembershipRole = "member" | "admin";

export type Membership = {
  status: MembershipStatus;
  role: MembershipRole;
  // Null for accounts created before chapters existed, until an admin sets it.
  chapter: Chapter | null;
};

export type CurrentMember =
  // Not signed in.
  | { user: null; membership: null; error: false }
  // Signed in, but the membership lookup failed (e.g. database or RLS problem).
  | { user: User; membership: null; error: true }
  // Signed in. `membership` is null if the user has no membership row.
  | { user: User; membership: Membership | null; error: false };

/**
 * Returns the signed-in user and their membership.
 *
 * This is the single place that answers "who is this and are they approved?".
 * Pages, layouts and Server Actions should all use it. Wrapped in `cache` so
 * it runs at most once per request, however many components call it.
 */
export const getCurrentMember = cache(async (): Promise<CurrentMember> => {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, membership: null, error: false };
  }

  const { data, error } = await supabase
    .from("memberships")
    .select("status, role, chapter")
    .eq("user_id", user.id)
    .maybeSingle<Membership>();

  if (error) {
    console.error("Failed to load membership", {
      userId: user.id,
      code: error.code,
      message: error.message,
    });
    return { user, membership: null, error: true };
  }

  return { user, membership: data, error: false };
});

// A signed-in user whose membership row was loaded.
type MemberWithMembership = { user: User; membership: Membership; error: false };

export function isApproved(
  member: CurrentMember,
): member is MemberWithMembership {
  return member.membership?.status === "approved";
}

// An approved member whose role is admin. A separate type so that when
// isAdmin() returns false, TypeScript still knows the member may be approved.
type AdminMember = MemberWithMembership & {
  membership: Membership & { role: "admin" };
};

// Matches public.is_admin() in the database: admins must also be approved.
export function isAdmin(member: CurrentMember): member is AdminMember {
  return isApproved(member) && member.membership.role === "admin";
}
