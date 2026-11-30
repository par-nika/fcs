import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ComingSoon from "@/components/ComingSoon";
import { Button, Kicker, formMessage } from "@/components/ui";
import { getCurrentMember, isAdmin, isApproved } from "@/lib/auth";
import {
  AUDIENCE_LABELS,
  MEETING_COLUMNS,
  formatMeetingDate,
  formatMeetingTime,
  googleCalendarUrl,
  type Meeting,
} from "@/lib/meetings";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";
import DeleteMeetingButton from "../DeleteMeetingButton";

export default async function MeetingPage(
  props: PageProps<"/portal/meetings/[id]">,
) {
  const { id } = await props.params;
  if (!isUuid(id)) notFound();

  const member = await getCurrentMember();
  if (!isApproved(member)) redirect("/pending-approval");

  // RLS hides meetings for other chapters, so those look "not found" too.
  const supabase = await createClient();
  const { data: meeting, error } = await supabase
    .from("meetings")
    .select(MEETING_COLUMNS)
    .eq("id", id)
    .maybeSingle<Meeting>();

  if (error) {
    console.error("Failed to load meeting", {
      id,
      code: error.code,
      message: error.message,
    });
    throw new Error("Meeting couldn't be loaded");
  }

  if (!meeting) notFound();

  const canManage =
    isAdmin(member) || meeting.organizer_id === member.user.id;
  const { error: errorKey } = await props.searchParams;

  return (
    <div className="mx-auto max-w-[1120px]">
      <Link
        href="/portal/meetings"
        className="text-sm font-bold text-navy hover:text-blue"
      >
        <span aria-hidden="true">←</span> All meetings
      </Link>

      <Kicker className="mt-8">{AUDIENCE_LABELS[meeting.audience]}</Kicker>
      <h1 className="mt-3 font-heading text-[clamp(2.75rem,5vw,4rem)] font-extrabold uppercase leading-[0.95] text-navy">
        {meeting.title}
      </h1>

      {errorKey === "delete" && (
        <p role="alert" className={`mt-6 ${formMessage}`}>
          The meeting couldn&apos;t be deleted. Only the organiser or an admin
          can delete it.
        </p>
      )}

      <section className="mt-10 border-t border-navy pt-10">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Detail label="Date">{formatMeetingDate(meeting)}</Detail>
          <Detail label="Time">{formatMeetingTime(meeting)}</Detail>
          <Detail label="Location">{meeting.location ?? "[Location]"}</Detail>
          <Detail label="Organiser">
            {meeting.organizer_email ?? "[Organiser]"}
          </Detail>
        </dl>

        {meeting.description && (
          <p className="mt-10 max-w-2xl whitespace-pre-line leading-relaxed text-ink">
            {meeting.description}
          </p>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          <Button
            href={googleCalendarUrl(meeting)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Add to Google Calendar
          </Button>

          {canManage && (
            <>
              <Button
                href={`/portal/meetings/${meeting.id}/edit`}
                variant="secondary"
              >
                Edit
              </Button>
              <DeleteMeetingButton meetingId={meeting.id} />
            </>
          )}
        </div>
      </section>

      <section className="mt-14 border-t border-navy/16 pt-10">
        <ComingSoon>Attendance and meeting notes will be added here.</ComingSoon>
      </section>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt>
        <Kicker as="span" tone="muted">
          {label}
        </Kicker>
      </dt>
      <dd className="mt-2 break-words font-bold text-ink">{children}</dd>
    </div>
  );
}
