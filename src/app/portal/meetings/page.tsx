import PortalSection from "@/components/PortalSection";

type Meeting = {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  type: string;
  status: "Upcoming" | "Completed";
};

const meetings: Meeting[] = [
  {
    id: 1,
    title: "Chapter team meeting",
    date: "2026-11-10",
    time: "16:00–17:00",
    location: "Lisbon campus",
    type: "Chapter",
    status: "Upcoming",
  },
  {
    id: 2,
    title: "Consulting case workshop",
    date: "2026-11-13",
    time: "14:00–16:00",
    location: "Room to be announced",
    type: "Learning",
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Society introduction",
    date: "2026-10-20",
    time: "15:00–16:00",
    location: "Lisbon campus",
    type: "General",
    status: "Completed",
  },
];

function MeetingCard({ meeting }: { meeting: Meeting }) {
  return (
    <article className="border border-[#171352]/15 bg-[#f8f7f2] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1800ad]">
            {meeting.type}
          </p>

          <h3 className="mt-2 text-xl font-semibold text-[#171352]">
            {meeting.title}
          </h3>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            meeting.status === "Upcoming"
              ? "bg-[#171352]/10 text-[#171352]"
              : "bg-[#242424]/10 text-[#242424]/70"
          }`}
        >
          {meeting.status}
        </span>
      </div>

      <div className="mt-5 space-y-2 text-sm text-[#242424]/75">
        <p>
          <span className="font-semibold text-[#242424]">Date:</span>{" "}
          {meeting.date}
        </p>
        <p>
          <span className="font-semibold text-[#242424]">Time:</span>{" "}
          {meeting.time}
        </p>
        <p>
          <span className="font-semibold text-[#242424]">Location:</span>{" "}
          {meeting.location}
        </p>
      </div>
    </article>
  );
}

export default function MeetingsPage() {
  const upcomingMeetings = meetings.filter(
    (meeting) => meeting.status === "Upcoming",
  );

  const pastMeetings = meetings.filter(
    (meeting) => meeting.status === "Completed",
  );

  return (
    <PortalSection
      title="Meetings"
      description="View upcoming meetings and revisit past meeting records."
    >
      <section>
        <h2 className="text-xl font-bold text-[#171352]">
          Upcoming meetings
        </h2>

        {upcomingMeetings.length > 0 ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {upcomingMeetings.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-[#242424]/70">
            No upcoming meetings.
          </p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-[#171352]">
          Past meetings
        </h2>

        {pastMeetings.length > 0 ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {pastMeetings.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-[#242424]/70">
            No past meetings.
          </p>
        )}
      </section>
    </PortalSection>
  );
}