"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentMember, isAdmin } from "@/lib/auth";
import { isChapter, type Chapter } from "@/lib/chapters";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";

type MembershipChanges = { status?: "approved" | "pending"; chapter?: Chapter };

// Server Actions can be called directly, not only from our buttons, so every
// action checks admin rights itself. The database policies enforce the same
// rule a second time.
async function requireAdmin() {
  const member = await getCurrentMember();

  if (!isAdmin(member)) {
    redirect("/portal/dashboard");
  }

  return member;
}

function readUserId(formData: FormData) {
  const userId = formData.get("userId");

  if (!isUuid(userId)) {
    redirect("/portal/admin?error=invalid");
  }

  return userId;
}

function readChapter(formData: FormData) {
  const chapter = formData.get("chapter");

  if (!isChapter(chapter)) {
    redirect("/portal/admin?error=chapter");
  }

  return chapter;
}

async function updateMembership(userId: string, changes: MembershipChanges) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("memberships")
    .update(changes)
    .eq("user_id", userId)
    .select("user_id");

  if (error || data.length === 0) {
    console.error("Failed to update membership", {
      userId,
      changes,
      code: error?.code,
      message: error?.message ?? "No row updated",
    });
    redirect("/portal/admin?error=update");
  }

  // Redirect (rather than just revalidate) so any earlier ?error= message is cleared.
  revalidatePath("/portal/admin");
  redirect("/portal/admin");
}

/** Approves a pending member and saves the chapter chosen next to the button. */
export async function approveMember(formData: FormData) {
  await requireAdmin();
  const userId = readUserId(formData);
  const chapter = readChapter(formData);

  await updateMembership(userId, { status: "approved", chapter });
}

/**
 * "Remove" sends the member back to pending, so they lose portal access but
 * keep their account and can be approved again later.
 */
export async function removeMember(formData: FormData) {
  const member = await requireAdmin();
  const userId = readUserId(formData);

  // Admins can't remove themselves, which would also lock them out.
  if (userId === member.user.id) {
    redirect("/portal/admin?error=self");
  }

  await updateMembership(userId, { status: "pending" });
}

/** Changes an approved member's chapter (including the admin's own). */
export async function changeChapter(formData: FormData) {
  await requireAdmin();
  const userId = readUserId(formData);
  const chapter = readChapter(formData);

  await updateMembership(userId, { chapter });
}
