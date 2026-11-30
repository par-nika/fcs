"use client";

import { useActionState } from "react";
import { Button, formMessage } from "@/components/ui";
import {
  ATTENDANCE_LABELS,
  ATTENDANCE_STATUSES,
  type AttendanceStatus,
} from "@/lib/attendance";
import { markMyAttendance } from "./attendance-actions";

/** Present / Absent buttons for the signed-in member's own attendance. */
export default function AttendanceButtons({
  meetingId,
  current,
}: {
  meetingId: string;
  current: AttendanceStatus | null;
}) {
  const [state, formAction, isPending] = useActionState(
    markMyAttendance.bind(null, meetingId),
    {},
  );

  return (
    <form action={formAction}>
      <div className="flex flex-wrap gap-3" role="group" aria-label="Your attendance">
        {ATTENDANCE_STATUSES.map((status) => {
          const selected = current === status;
          return (
            <Button
              key={status}
              type="submit"
              name="status"
              value={status}
              disabled={isPending}
              aria-pressed={selected}
              variant={selected ? "primary" : "secondary"}
            >
              {selected && <span aria-hidden="true">✓</span>}
              {ATTENDANCE_LABELS[status]}
            </Button>
          );
        })}
      </div>

      {state.error && (
        <p role="alert" className={`mt-4 ${formMessage}`}>
          {state.error}
        </p>
      )}
    </form>
  );
}
