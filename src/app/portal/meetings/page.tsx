import Link from "next/link";
import { redirect } from "next/navigation";
import PortalSection from "@/components/PortalSection";
import { Button, Kicker } from "@/components/ui";
import { getCurrentMember, isAdmin, isApproved } from "@/lib/auth";
import { CHAPTER_LABELS } from "@/lib/chapters";
import {
  AUDIENCE_LABELS,
  MEETING_COLUMNS,
  formatMeetingDate,
  formatMeetingTime,
  splitUpcomingAndPast,
  type Meeting,
} from "@/lib/meetings";
import { createClient } from "@/lib/supabase/server";

export default async function MeetingsPage() {
  const member = await getCurrentMember();
  if (!isApproved(member)) redirect("/pending-approval");

  // RLS returns only the meetings this member may see: "All" meetings plus
  // their chapter's (admins see everything).
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("meetings")
    .select(MEETING_COLUMNS)
    .order("starts_at", { ascending: true })
    .overrideTypes<Meeting[], { merge: false }>();

  if (error) {
    console.error("Failed to load meetings", {
      code: error.code,
      message: error.message,
    });
  }

  const { upcoming, past } = splitUpcomingAndPast(data ?? []);

  const chapter = member.membership.chapter;
  const visibility = isAdmin(member)
    ? "As an admin you can see every chapter's meetings."
    : chapter
      ? `You're seeing meetings for ${CHAPTER_LABELS[chapter]} and for all chapters.`
      : "Your chapter isn't set yet, so you're only seeing meetings for all chapters. Ask an admin to set it.";

  return (
    <PortalSection
      title="Meetings"
      description="Upcoming and past meetings for your chapter and the whole society."
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-muted">{visibility}</p>
        <Button href="/portal/meetings/new">Organise a meeting</Button>
      </div>

      {error ? (
        <p role="alert" className="mt-10 text-[#b42318]">
          Meetings couldn&apos;t be loaded. Please refresh the page.
        </p>
      ) : (
        <>
          <MeetingList
            title="Upcoming"
            meetings={upcoming}
            emptyText="No upcoming meetings."
          />
          <MeetingList
            title="Past"
            meetings={past}
            emptyText="No past meetings."
          />
        </>
      )}
    </PortalSection>
  );
}

function MeetingList({
  title,
  meetings,
  emptyText,
}: {
  title: string;
  meetings: Meeting[];
  emptyText: string;
}) {
  return (
    <section className="mt-12">
      <h2 className="font-heading text-[34px] font-bold uppercase leading-none text-navy">
        {title}
      </h2>

      {meetings.length === 0 ? (
        <p className="mt-4 text-muted">{emptyText}</p>
      ) : (
        <ul className="mt-6 grid gap-6 lg:grid-cols-2">
          {meetings.map((meeting) => (
            <li key={meeting.id}>
              <MeetingCard meeting={meeting} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function MeetingCard({ meeting }: { meeting: Meeting }) {
  return (
    <Link
      href={`/portal/meetings/${meeting.id}`}
      className="group flex h-full flex-col border border-navy/16 bg-off-white px-7 pt-7 pb-6 transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
    >
      <Kicker>{AUDIENCE_LABELS[meeting.audience]}</Kicker>

      <h3 className="mt-2 font-heading text-[28px] font-bold uppercase leading-none text-navy">
        {meeting.title}
      </h3>

      <dl className="mt-5 space-y-1 text-sm text-ink">
        <div>
          <dt className="sr-only">Date</dt>
          <dd className="font-bold">{formatMeetingDate(meeting)}</dd>
        </div>
        <div>
          <dt className="sr-only">Time</dt>
          <dd>{formatMeetingTime(meeting)}</dd>
        </div>
        {meeting.location && (
          <div>
            <dt className="sr-only">Location</dt>
            <dd className="text-muted">{meeting.location}</dd>
          </div>
        )}
      </dl>

      <span className="mt-auto pt-6 text-sm font-bold text-navy group-hover:text-blue">
        View meeting <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
