import { Kicker, cn, formMessage } from "@/components/ui";
import {
  ATTENDANCE_LABELS,
  type AttendanceStatus,
  type RosterEntry,
} from "@/lib/attendance";
import { CHAPTER_LABELS } from "@/lib/chapters";
import { adminSetAttendance } from "./attendance-actions";

const GROUPS: { key: AttendanceStatus | "none"; title: string }[] = [
  { key: "present", title: "Present" },
  { key: "absent", title: "Absent" },
  { key: "none", title: "No response" },
];

/**
 * Full attendance list for admins and the meeting's organiser. Admins get a
 * Present / Absent / Clear control on every row. The organiser can only view.
 */
export default function AttendanceRoster({
  meetingId,
  entries,
  canEdit,
  error,
}: {
  meetingId: string;
  entries: RosterEntry[];
  canEdit: boolean;
  error?: string;
}) {
  return (
    <section
      id="attendance-list"
      className="mt-14 scroll-mt-8 border-t border-navy/16 pt-10"
    >
      <h2 className="font-heading text-[34px] font-bold uppercase leading-none text-navy">
        Attendance list
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        Everyone in this meeting&apos;s audience, plus anyone else who answered.
        {canEdit
          ? " As an admin you can set or clear anyone's attendance, even after marking has closed."
          : " Only admins can change other members' answers."}
      </p>

      {error && (
        <p role="alert" className={`mt-6 ${formMessage}`}>
          {error}
        </p>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        {GROUPS.map(({ key, title }) => {
          const rows = entries.filter((entry) => (entry.status ?? "none") === key);

          return (
            <div key={key} className="min-w-0">
              <h3 className="font-heading text-2xl font-bold uppercase text-navy">
                {title} <span className="font-normal text-muted">({rows.length})</span>
              </h3>

              {rows.length === 0 ? (
                <p className="mt-3 text-sm text-muted">No one.</p>
              ) : (
                <ul className="mt-4 divide-y divide-navy/12 border border-navy/16 bg-off-white">
                  {rows.map((entry) => (
                    <RosterRow
                      key={entry.user_id}
                      meetingId={meetingId}
                      entry={entry}
                      canEdit={canEdit}
                    />
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function RosterRow({
  meetingId,
  entry,
  canEdit,
}: {
  meetingId: string;
  entry: RosterEntry;
  canEdit: boolean;
}) {
  const choices: (AttendanceStatus | "clear")[] = ["present", "absent", "clear"];

  return (
    <li className="px-4 py-3">
      <p className="break-all text-sm font-bold text-navy">
        {entry.email ?? "[Unknown member]"}
      </p>
      <Kicker tone="muted" className="mt-1">
        {entry.chapter ? CHAPTER_LABELS[entry.chapter] : "No chapter"}
        {!entry.in_audience && " · Not in audience"}
      </Kicker>

      {canEdit && (
        <form action={adminSetAttendance} className="mt-3 flex flex-wrap gap-2">
          <input type="hidden" name="meetingId" value={meetingId} />
          <input type="hidden" name="userId" value={entry.user_id} />
          {choices.map((choice) => {
            const selected =
              choice === "clear" ? entry.status === null : entry.status === choice;
            // "Clear" only makes sense when there's an answer to clear.
            if (choice === "clear" && entry.status === null) return null;

            return (
              <button
                key={choice}
                type="submit"
                name="status"
                value={choice}
                aria-pressed={selected}
                aria-label={`${choice === "clear" ? "Clear" : ATTENDANCE_LABELS[choice]} for ${entry.email ?? "this member"}`}
                className={cn(
                  "min-h-9 border px-3 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
                  selected
                    ? "border-navy bg-navy text-off-white"
                    : "border-navy/30 text-navy hover:border-navy",
                )}
              >
                {choice === "clear" ? "Clear" : ATTENDANCE_LABELS[choice]}
              </button>
            );
          })}
        </form>
      )}
    </li>
  );
}
