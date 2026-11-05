"use client";

import { useState } from "react";
import Link from "next/link";
import { meetings } from "@/lib/meetings";

export default function MeetingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [meetingId, setMeetingId] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [attendance, setAttendance] = useState("Not recorded");

  // Resolve the dynamic route parameter.
  if (meetingId === null) {
    params.then(({ id }) => setMeetingId(id));
    return <p className="p-8 text-[#242424]/70">Loading meeting...</p>;
  }

  const meeting = meetings.find(
    (item) => item.id === Number(meetingId),
  );

  if (!meeting) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold text-[#171352]">
          Meeting not found
        </h1>
        <Link
          href="/portal/meetings"
          className="mt-4 inline-block text-[#1800ad] underline"
        >
          Back to meetings
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <Link
        href="/portal/meetings"
        className="text-sm font-semibold text-[#1800ad] hover:underline"
      >
        ← Back to meetings
      </Link>

      <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#1800ad]">
        {meeting.type} meeting
      </p>

      <h1 className="mt-3 text-4xl font-bold text-[#171352]">
        {meeting.title}
      </h1>

      <div className="mt-6 space-y-2 text-[#242424]/75">
        <p>Date: {meeting.date}</p>
        <p>Time: {meeting.time}</p>
        <p>Location: {meeting.location}</p>
        <p>Status: {meeting.status}</p>
      </div>

      <section className="mt-10 border-t border-[#171352]/15 pt-8">
        <h2 className="text-xl font-bold text-[#171352]">
          Attendance
        </h2>

        <label
          htmlFor="attendance"
          className="mt-4 block text-sm font-medium"
        >
          Attendance status
        </label>

        <select
          id="attendance"
          value={attendance}
          onChange={(event) => setAttendance(event.target.value)}
          className="mt-2 border border-[#171352]/20 bg-[#f8f7f2] px-3 py-2"
        >
          <option>Not recorded</option>
          <option>Present</option>
          <option>Absent</option>
          <option>Excused</option>
        </select>
      </section>

      <section className="mt-10 border-t border-[#171352]/15 pt-8">
        <h2 className="text-xl font-bold text-[#171352]">
          Meeting notes
        </h2>

        <label
          htmlFor="notes"
          className="mt-4 block text-sm font-medium"
        >
          Notes
        </label>

        <textarea
          id="notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Write your meeting notes here..."
          rows={7}
          className="mt-2 w-full border border-[#171352]/20 bg-[#f8f7f2] p-4"
        />

        <p className="mt-2 text-xs text-[#242424]/60">
          Notes and attendance are temporary and will reset when you leave
          this page. Saving will be added with the backend.
        </p>
      </section>
    </main>
  );
}