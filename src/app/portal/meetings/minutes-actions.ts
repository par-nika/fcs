"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentMember, isApproved } from "@/lib/auth";
import { MINUTES_MAX_LENGTH, isMinutesStatus } from "@/lib/minutes";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";

/** Returned to the editor when saving fails, so it can keep what was typed. */
export type MinutesFormState = {
  error?: string;
  body?: string;
  // Changes on every failed attempt so the editor refills with `body`.
  attempt?: number;
};

// Server Actions can be called directly, so each checks the member itself.
// RLS enforces who may write, edit or delete minutes.
async function requireApprovedMember() {
  const member = await getCurrentMember();
  if (!isApproved(member)) redirect("/pending-approval");
  return member;
}

function readForm(formData: FormData) {
  const body = formData.get("body");
  const status = formData.get("status");

  return {
    // Keep the author's formatting. Only trailing whitespace is dropped.
    body: typeof body === "string" ? body.trimEnd() : "",
    status,
  };
}

function validate(body: string, status: unknown) {
  if (!isMinutesStatus(status)) return "Choose whether to save a draft or publish.";
  if (!body.trim()) return "The minutes are empty.";
  if (body.length > MINUTES_MAX_LENGTH) {
    return `The minutes are too long (maximum ${MINUTES_MAX_LENGTH.toLocaleString("en-GB")} characters).`;
  }
  return null;
}

const failed = (error: string, body: string): MinutesFormState => ({
  error,
  body,
  attempt: Date.now(),
});

export async function createMinutes(
  meetingId: string,
  _previous: MinutesFormState,
  formData: FormData,
): Promise<MinutesFormState> {
  await requireApprovedMember();
  if (!isUuid(meetingId)) redirect("/portal/meetings");

  const { body, status } = readForm(formData);
  const problem = validate(body, status);
  if (problem) return failed(problem, body);

  const supabase = await createClient();
  // The author is set by a database trigger, not sent from here.
  const { error } = await supabase
    .from("meeting_minutes")
    .insert({ meeting_id: meetingId, body, status });

  if (error) {
    console.error("Failed to create minutes", {
      meetingId,
      code: error.code,
      message: error.message,
    });
    return failed("The minutes couldn't be saved. Please try again.", body);
  }

  revalidatePath(`/portal/meetings/${meetingId}`);
  redirect(`/portal/meetings/${meetingId}#minutes`);
}

export async function updateMinutes(
  minutesId: string,
  meetingId: string,
  _previous: MinutesFormState,
  formData: FormData,
): Promise<MinutesFormState> {
  await requireApprovedMember();
  if (!isUuid(minutesId) || !isUuid(meetingId)) redirect("/portal/meetings");

  const { body, status } = readForm(formData);
  const problem = validate(body, status);
  if (problem) return failed(problem, body);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("meeting_minutes")
    .update({ body, status })
    .eq("id", minutesId)
    .eq("meeting_id", meetingId)
    .select("id");

  // No row updated: the minutes are gone or this member can't edit them.
  if (error || data.length === 0) {
    console.error("Failed to update minutes", {
      minutesId,
      code: error?.code,
      message: error?.message ?? "No row updated",
    });
    return failed(
      "The changes couldn't be saved. Only the author or an admin can edit these minutes.",
      body,
    );
  }

  revalidatePath(`/portal/meetings/${meetingId}`);
  redirect(`/portal/meetings/${meetingId}#minutes`);
}

export async function deleteMinutes(formData: FormData) {
  await requireApprovedMember();

  const minutesId = formData.get("minutesId");
  const meetingId = formData.get("meetingId");
  if (!isUuid(minutesId) || !isUuid(meetingId)) redirect("/portal/meetings");

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("meeting_minutes")
    .delete()
    .eq("id", minutesId)
    .eq("meeting_id", meetingId)
    .select("id");

  if (error || data.length === 0) {
    console.error("Failed to delete minutes", {
      minutesId,
      code: error?.code,
      message: error?.message ?? "No row deleted",
    });
    redirect(`/portal/meetings/${meetingId}/minutes/${minutesId}/edit?error=delete`);
  }

  revalidatePath(`/portal/meetings/${meetingId}`);
  redirect(`/portal/meetings/${meetingId}#minutes`);
}
