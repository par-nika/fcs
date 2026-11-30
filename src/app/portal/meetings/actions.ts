"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentMember, isApproved } from "@/lib/auth";
import {
  isAudience,
  isMeetingTimezone,
  wallClockToUtc,
} from "@/lib/meetings";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";

/** The meeting form's fields, as typed (all strings). */
export type MeetingFormValues = {
  title: string;
  audience: string;
  timezone: string;
  date: string;
  start: string;
  end: string;
  location: string;
  description: string;
};

/** Returned to the form when saving fails, so it can show the error and keep what was typed. */
export type MeetingFormState = {
  error?: string;
  values?: MeetingFormValues;
};

function readValues(formData: FormData): MeetingFormValues {
  const get = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value.trim() : "";
  };

  return {
    title: get("title"),
    audience: get("audience"),
    timezone: get("timezone"),
    date: get("date"),
    start: get("start"),
    end: get("end"),
    location: get("location"),
    description: get("description"),
  };
}

// The same limits as the database's check constraints, with friendly messages.
function validate(values: MeetingFormValues) {
  if (!values.title) return { error: "Give the meeting a title." };
  if (values.title.length > 200) return { error: "The title is too long." };
  if (values.location.length > 300) return { error: "The location is too long." };
  if (values.description.length > 5000) {
    return { error: "The description is too long." };
  }
  if (!isAudience(values.audience)) return { error: "Choose who the meeting is for." };
  if (!isMeetingTimezone(values.timezone)) return { error: "Choose a time zone." };

  const startsAt = wallClockToUtc(values.date, values.start, values.timezone);
  const endsAt = wallClockToUtc(values.date, values.end, values.timezone);

  if (!startsAt || !endsAt) return { error: "Enter a valid date, start time and end time." };
  if (endsAt <= startsAt) return { error: "The meeting must end after it starts." };

  return {
    row: {
      title: values.title,
      audience: values.audience,
      timezone: values.timezone,
      starts_at: startsAt.toISOString(),
      ends_at: endsAt.toISOString(),
      location: values.location || null,
      description: values.description || null,
    },
  };
}

// Server Actions can be called directly, so each one checks the member itself.
// RLS in the database enforces the same rules again.
async function requireApprovedMember() {
  const member = await getCurrentMember();

  if (!isApproved(member)) {
    redirect("/pending-approval");
  }

  return member;
}

export async function createMeeting(
  _previous: MeetingFormState,
  formData: FormData,
): Promise<MeetingFormState> {
  await requireApprovedMember();

  const values = readValues(formData);
  const result = validate(values);
  if ("error" in result) return { error: result.error, values };

  const supabase = await createClient();
  // The organiser is filled in by a database trigger, not sent from here.
  const { data, error } = await supabase
    .from("meetings")
    .insert(result.row)
    .select("id")
    .single();

  if (error) {
    console.error("Failed to create meeting", {
      code: error.code,
      message: error.message,
    });
    return { error: "The meeting couldn't be saved. Please try again.", values };
  }

  revalidatePath("/portal/meetings");
  redirect(`/portal/meetings/${data.id}`);
}

export async function updateMeeting(
  meetingId: string,
  _previous: MeetingFormState,
  formData: FormData,
): Promise<MeetingFormState> {
  await requireApprovedMember();

  if (!isUuid(meetingId)) redirect("/portal/meetings");

  const values = readValues(formData);
  const result = validate(values);
  if ("error" in result) return { error: result.error, values };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("meetings")
    .update(result.row)
    .eq("id", meetingId)
    .select("id");

  // No row updated means the meeting is gone or this member can't edit it.
  if (error || data.length === 0) {
    console.error("Failed to update meeting", {
      meetingId,
      code: error?.code,
      message: error?.message ?? "No row updated",
    });
    return {
      error: "The changes couldn't be saved. Only the organiser or an admin can edit this meeting.",
      values,
    };
  }

  revalidatePath("/portal/meetings");
  revalidatePath(`/portal/meetings/${meetingId}`);
  redirect(`/portal/meetings/${meetingId}`);
}

export async function deleteMeeting(formData: FormData) {
  await requireApprovedMember();

  const meetingId = formData.get("meetingId");
  if (!isUuid(meetingId)) redirect("/portal/meetings");

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("meetings")
    .delete()
    .eq("id", meetingId)
    .select("id");

  if (error || data.length === 0) {
    console.error("Failed to delete meeting", {
      meetingId,
      code: error?.code,
      message: error?.message ?? "No row deleted",
    });
    redirect(`/portal/meetings/${meetingId}?error=delete`);
  }

  revalidatePath("/portal/meetings");
  redirect("/portal/meetings");
}
