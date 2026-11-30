import type { Chapter } from "@/lib/chapters";
import type { Meeting } from "@/lib/meetings";

// Must match the check constraint in supabase/migrations.
export const ATTENDANCE_STATUSES = ["present", "absent"] as const;
export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

export const ATTENDANCE_LABELS: Record<AttendanceStatus, string> = {
  present: "Present",
  absent: "Absent",
};

export function isAttendanceStatus(value: unknown): value is AttendanceStatus {
  return ATTENDANCE_STATUSES.includes(value as AttendanceStatus);
}

/** Members can mark attendance until this many days after a meeting ends. */
export const ATTENDANCE_WINDOW_DAYS = 7;

/** When marking closes. Mirrors public.attendance_is_open(). */
export function attendanceClosesAt(meeting: Meeting) {
  const dayMs = 24 * 60 * 60 * 1000;
  return new Date(
    new Date(meeting.ends_at).getTime() + ATTENDANCE_WINDOW_DAYS * dayMs,
  );
}

/**
 * Whether marking is still open, for showing the right controls. The
 * database makes the real decision with its own clock.
 */
export function isAttendanceOpen(meeting: Meeting, now = Date.now()) {
  return now <= attendanceClosesAt(meeting).getTime();
}

/** True until the meeting has started. "Absent" then means sending apologies. */
export function hasMeetingStarted(meeting: Meeting, now = Date.now()) {
  return now >= new Date(meeting.starts_at).getTime();
}

/** One row from public.meeting_attendance_roster(). */
export type RosterEntry = {
  user_id: string;
  email: string | null;
  chapter: Chapter | null;
  status: AttendanceStatus | null;
  updated_at: string | null;
  in_audience: boolean;
};
