import { cache } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export type Membership = {
  status: string;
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
    .select("status")
    .eq("user_id", user.id)
    .maybeSingle();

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

export function isApproved(member: CurrentMember) {
  return member.membership?.status === "approved";
}
