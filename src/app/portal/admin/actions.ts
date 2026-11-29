"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentMember, isAdmin, type MembershipStatus } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Server Actions can be called directly, not only from our buttons, so every
// action checks admin rights itself. The database policies enforce the same
// rule a second time.
async function setMemberStatus(formData: FormData, status: MembershipStatus) {
  const member = await getCurrentMember();

  if (!isAdmin(member)) {
    redirect("/portal/dashboard");
  }

  const userId = formData.get("userId");

  if (typeof userId !== "string" || !UUID_PATTERN.test(userId)) {
    redirect("/portal/admin?error=invalid");
  }

  // Admins can't remove themselves, which would also lock them out.
  if (userId === member.user.id) {
    redirect("/portal/admin?error=self");
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("memberships")
    .update({ status })
    .eq("user_id", userId)
    .select("user_id");

  if (error || data.length === 0) {
    console.error("Failed to update membership status", {
      userId,
      status,
      code: error?.code,
      message: error?.message ?? "No row updated",
    });
    redirect("/portal/admin?error=update");
  }

  // Redirect (rather than just revalidate) so any earlier ?error= message is cleared.
  revalidatePath("/portal/admin");
  redirect("/portal/admin");
}

export async function approveMember(formData: FormData) {
  await setMemberStatus(formData, "approved");
}

// "Remove" sends the member back to pending, so they lose portal access but
// keep their account and can be approved again later.
export async function removeMember(formData: FormData) {
  await setMemberStatus(formData, "pending");
}
