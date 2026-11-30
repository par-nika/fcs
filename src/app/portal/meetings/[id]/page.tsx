import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Markdown from "@/components/Markdown";
import { Button, Kicker, formMessage } from "@/components/ui";
import { getCurrentMember, isAdmin, isApproved } from "@/lib/auth";
import {
  ATTENDANCE_LABELS,
  attendanceClosesAt,
  hasMeetingStarted,
  isAttendanceOpen,
  type AttendanceStatus,
  type RosterEntry,
} from "@/lib/attendance";
import {
  AUDIENCE_LABELS,
  MEETING_COLUMNS,
  formatMeetingDate,
  formatMeetingTime,
  googleCalendarUrl,
  type Meeting,
} from "@/lib/meetings";
import {
  MINUTES_COLUMNS,
  formatDateTime,
  wasEditedAfterPublishing,
  type Minutes,
} from "@/lib/minutes";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";
import AttendanceButtons from "../AttendanceButtons";
import AttendanceRoster from "../AttendanceRoster";
import DeleteMeetingButton from "../DeleteMeetingButton";

const errorMessages: Record<string, string> = {
  delete:
    "The meeting couldn't be deleted. Only the organiser or an admin can delete it.",
  roster: "That attendance change couldn't be saved. Please try again.",
};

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

  const userId = member.user.id;
  const admin = isAdmin(member);
  const isOrganiser = meeting.organizer_id === userId;
  const canManage = admin || isOrganiser;

  // Everything below is filtered by RLS. The roster function returns rows
  // only to admins and the organiser.
  const [myAttendance, minutesResult, rosterResult] = await Promise.all([
    supabase
      .from("meeting_attendance")
      .select("status")
      .eq("meeting_id", id)
      .eq("user_id", userId)
      .maybeSingle<{ status: AttendanceStatus }>(),
    supabase
      .from("meeting_minutes")
      .select(MINUTES_COLUMNS)
      .eq("meeting_id", id)
      .overrideTypes<Minutes[], { merge: false }>(),
    canManage
      ? supabase.rpc("meeting_attendance_roster", { p_meeting_id: id })
      : null,
  ]);

  for (const [name, result] of [
    ["attendance", myAttendance],
    ["minutes", minutesResult],
    ["roster", rosterResult],
  ] as const) {
    if (result?.error) {
      console.error(`Failed to load meeting ${name}`, {
        id,
        code: result.error.code,
        message: result.error.message,
      });
    }
  }

  const { error: errorKey } = await props.searchParams;
  const errorMessage =
    typeof errorKey === "string" ? errorMessages[errorKey] : undefined;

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

      {errorMessage && errorKey !== "roster" && (
        <p role="alert" className={`mt-6 ${formMessage}`}>
          {errorMessage}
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

      <YourAttendance
        meeting={meeting}
        current={myAttendance.data?.status ?? null}
        failed={Boolean(myAttendance.error)}
      />

      <MinutesSection
        meeting={meeting}
        minutes={minutesResult.data ?? []}
        failed={Boolean(minutesResult.error)}
        userId={userId}
        admin={admin}
      />

      {canManage && (
        <AttendanceRoster
          meetingId={meeting.id}
          // The roster function returns a set of RosterEntry rows (see the migration).
          entries={(rosterResult?.data as RosterEntry[] | null) ?? []}
          canEdit={admin}
          error={
            rosterResult?.error
              ? "The attendance list couldn't be loaded. Please refresh the page."
              : errorKey === "roster"
                ? errorMessages.roster
                : undefined
          }
        />
      )}
    </div>
  );
}

function YourAttendance({
  meeting,
  current,
  failed,
}: {
  meeting: Meeting;
  current: AttendanceStatus | null;
  failed: boolean;
}) {
  const open = isAttendanceOpen(meeting);
  const closesAt = formatDateTime(
    attendanceClosesAt(meeting).toISOString(),
    meeting.timezone,
  );

  return (
    <section className="mt-14 border-t border-navy/16 pt-10">
      <h2 className="font-heading text-[34px] font-bold uppercase leading-none text-navy">
        Your attendance
      </h2>

      {failed ? (
        <p role="alert" className={`mt-4 ${formMessage}`}>
          Your attendance couldn&apos;t be loaded. Please refresh the page.
        </p>
      ) : open ? (
        <>
          <p className="mt-3 max-w-2xl text-muted">
            {current
              ? `You've answered ${ATTENDANCE_LABELS[current]}. You can change it until ${closesAt}.`
              : `Let the organiser know whether you'll be there. You can answer until ${closesAt}.`}
            {!hasMeetingStarted(meeting) &&
              " Choosing Absent before the meeting sends your apologies."}
          </p>
          <div className="mt-5">
            <AttendanceButtons meetingId={meeting.id} current={current} />
          </div>
        </>
      ) : (
        <p className="mt-3 max-w-2xl text-ink">
          {current ? (
            <>
              You answered <strong>{ATTENDANCE_LABELS[current]}</strong>.
            </>
          ) : (
            "You didn't answer."
          )}{" "}
          <span className="text-muted">
            Marking closed on {closesAt}. Ask an admin if this needs correcting.
          </span>
        </p>
      )}
    </section>
  );
}

function MinutesSection({
  meeting,
  minutes,
  failed,
  userId,
  admin,
}: {
  meeting: Meeting;
  minutes: Minutes[];
  failed: boolean;
  userId: string;
  admin: boolean;
}) {
  const newest = (a: string, b: string) => new Date(b).getTime() - new Date(a).getTime();

  // Drafts first (the reader's own work in progress), then published minutes,
  // newest first.
  const drafts = minutes
    .filter((m) => m.status === "draft")
    .sort((a, b) => newest(a.updated_at, b.updated_at));
  const published = minutes
    .filter((m) => m.status === "published")
    .sort((a, b) => newest(a.published_at!, b.published_at!));

  return (
    <section id="minutes" className="mt-14 scroll-mt-8 border-t border-navy/16 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-heading text-[34px] font-bold uppercase leading-none text-navy">
          Minutes
        </h2>
        <Button href={`/portal/meetings/${meeting.id}/minutes/new`} variant="secondary">
          Write minutes
        </Button>
      </div>

      {failed ? (
        <p role="alert" className={`mt-6 ${formMessage}`}>
          Minutes couldn&apos;t be loaded. Please refresh the page.
        </p>
      ) : drafts.length + published.length === 0 ? (
        <p className="mt-4 text-muted">No minutes yet.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {[...drafts, ...published].map((entry) => (
            <MinutesCard
              key={entry.id}
              meeting={meeting}
              minutes={entry}
              isAuthor={entry.author_id === userId}
              canEdit={admin || entry.author_id === userId}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

function MinutesCard({
  meeting,
  minutes,
  isAuthor,
  canEdit,
}: {
  meeting: Meeting;
  minutes: Minutes;
  isAuthor: boolean;
  canEdit: boolean;
}) {
  const author = minutes.author_email ?? "[Former member]";
  const isDraft = minutes.status === "draft";

  return (
    <li
      className={
        isDraft
          ? "border border-dashed border-navy/40 bg-white px-6 py-6"
          : "border border-navy/16 bg-off-white px-6 py-6"
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          {isDraft && (
            <Kicker>
              {isAuthor
                ? "Draft — only you and admins can see this"
                : `Draft by ${author} — visible to the author and admins`}
            </Kicker>
          )}
          <p className={`${isDraft ? "mt-1" : ""} break-all text-sm text-muted`}>
            {isDraft ? (
              <>Last saved {formatDateTime(minutes.updated_at, meeting.timezone)}</>
            ) : (
              <>
                By <strong className="text-ink">{author}</strong> · Published{" "}
                {formatDateTime(minutes.published_at!, meeting.timezone)}
                {wasEditedAfterPublishing(minutes) &&
                  ` · Last edited ${formatDateTime(minutes.updated_at, meeting.timezone)}`}
              </>
            )}
          </p>
        </div>

        {canEdit && (
          <Button
            href={`/portal/meetings/${meeting.id}/minutes/${minutes.id}/edit`}
            variant="text"
          >
            Edit
          </Button>
        )}
      </div>

      <div className="mt-5 max-w-3xl">
        <Markdown>{minutes.body}</Markdown>
      </div>
    </li>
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
