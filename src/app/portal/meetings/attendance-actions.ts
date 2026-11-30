"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getCurrentMember, isAdmin, isApproved } from "@/lib/auth";
import { isAttendanceStatus, type AttendanceStatus } from "@/lib/attendance";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";

export type AttendanceFormState = { error?: string };

const UNIQUE_VIOLATION = "23505";

/**
 * Saves one member's answer for one meeting. Updates the existing row if
 * there is one, otherwise inserts. (An upsert would need update rights on
 * meeting_id and user_id, which the database deliberately doesn't grant.)
 * RLS decides whether the change is allowed.
 */
async function saveAttendance(
  supabase: SupabaseClient,
  meetingId: string,
  userId: string,
  status: AttendanceStatus,
) {
  const update = () =>
    supabase
      .from("meeting_attendance")
      .update({ status })
      .eq("meeting_id", meetingId)
      .eq("user_id", userId)
      .select("user_id");

  const updated = await update();
  if (updated.error) return updated.error;
  if (updated.data.length > 0) return null;

  const inserted = await supabase
    .from("meeting_attendance")
    .insert({ meeting_id: meetingId, user_id: userId, status });
  if (!inserted.error) return null;

  // Someone saved at the same moment (e.g. a double click): update instead.
  if (inserted.error.code === UNIQUE_VIOLATION) {
    const retried = await update();
    if (retried.error) return retried.error;
    if (retried.data.length > 0) return null;
  }

  return inserted.error;
}

/** "Your attendance" buttons: a member marks themselves present or absent. */
export async function markMyAttendance(
  meetingId: string,
  _previous: AttendanceFormState,
  formData: FormData,
): Promise<AttendanceFormState> {
  const member = await getCurrentMember();
  if (!isApproved(member)) redirect("/pending-approval");

  if (!isUuid(meetingId)) return { error: "That meeting wasn't found." };

  const status = formData.get("status");
  if (!isAttendanceStatus(status)) return { error: "Choose Present or Absent." };

  const supabase = await createClient();
  const error = await saveAttendance(supabase, meetingId, member.user.id, status);

  if (error) {
    console.error("Failed to mark attendance", {
      meetingId,
      code: error.code,
      message: error.message,
    });
    return {
      error:
        "Your attendance couldn't be saved. Marking may have closed. Refresh the page to check.",
    };
  }

  revalidatePath(`/portal/meetings/${meetingId}`);
  return {};
}

/** Attendance list: an admin sets, corrects or clears anyone's answer. */
export async function adminSetAttendance(formData: FormData) {
  const member = await getCurrentMember();
  if (!isAdmin(member)) redirect("/portal/dashboard");

  const meetingId = formData.get("meetingId");
  const userId = formData.get("userId");
  const status = formData.get("status");

  if (!isUuid(meetingId)) redirect("/portal/meetings");

  const backToList = `/portal/meetings/${meetingId}#attendance-list`;

  if (!isUuid(userId) || !(status === "clear" || isAttendanceStatus(status))) {
    redirect(`/portal/meetings/${meetingId}?error=roster#attendance-list`);
  }

  const supabase = await createClient();
  let error;

  if (status === "clear") {
    ({ error } = await supabase
      .from("meeting_attendance")
      .delete()
      .eq("meeting_id", meetingId)
      .eq("user_id", userId));
  } else {
    error = await saveAttendance(supabase, meetingId, userId, status);
  }

  if (error) {
    console.error("Failed to set attendance", {
      meetingId,
      userId,
      status,
      code: error.code,
      message: error.message,
    });
    redirect(`/portal/meetings/${meetingId}?error=roster#attendance-list`);
  }

  revalidatePath(`/portal/meetings/${meetingId}`);
  redirect(backToList);
}
