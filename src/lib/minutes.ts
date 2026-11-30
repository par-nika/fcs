// Must match the check constraints in supabase/migrations.
export const MINUTES_MAX_LENGTH = 50000;

export type MinutesStatus = "draft" | "published";

export function isMinutesStatus(value: unknown): value is MinutesStatus {
  return value === "draft" || value === "published";
}

export type Minutes = {
  id: string;
  meeting_id: string;
  author_id: string | null;
  author_email: string | null;
  body: string;
  status: MinutesStatus;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

export const MINUTES_COLUMNS =
  "id, meeting_id, author_id, author_email, body, status, created_at, updated_at, published_at";

/** True if published minutes were edited after they were published. */
export function wasEditedAfterPublishing(minutes: Minutes) {
  return (
    minutes.published_at !== null &&
    new Date(minutes.updated_at).getTime() >
      new Date(minutes.published_at).getTime()
  );
}

/** "3 Dec 2026, 14:05" in the given time zone (use the meeting's). */
export function formatDateTime(iso: string, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(new Date(iso));
}
