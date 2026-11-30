import { CHAPTERS, CHAPTER_LABELS, type Chapter } from "@/lib/chapters";

// Who a meeting is for. Must match the check constraints in supabase/migrations.
export const AUDIENCES = ["all", ...CHAPTERS] as const;
export type Audience = (typeof AUDIENCES)[number];

export const AUDIENCE_LABELS: Record<Audience, string> = {
  all: "All chapters",
  ...CHAPTER_LABELS,
};

export function isAudience(value: unknown): value is Audience {
  return AUDIENCES.includes(value as Audience);
}

// Time zones a meeting can be planned in.
export const TIMEZONES = {
  "Europe/Lisbon": "Lisbon time",
  "Europe/Paris": "Paris time",
  "Europe/Berlin": "Berlin time",
} as const;

export type MeetingTimezone = keyof typeof TIMEZONES;

export function isMeetingTimezone(value: unknown): value is MeetingTimezone {
  return typeof value === "string" && value in TIMEZONES;
}

export const CHAPTER_TIMEZONES: Record<Chapter, MeetingTimezone> = {
  lisbon: "Europe/Lisbon",
  paris: "Europe/Paris",
  berlin: "Europe/Berlin",
};

export type Meeting = {
  id: string;
  title: string;
  description: string | null;
  audience: Audience;
  starts_at: string;
  ends_at: string;
  timezone: MeetingTimezone;
  location: string | null;
  organizer_id: string | null;
  organizer_email: string | null;
};

export const MEETING_COLUMNS =
  "id, title, description, audience, starts_at, ends_at, timezone, location, organizer_id, organizer_email";

/**
 * Splits meetings (sorted by start time) into upcoming, soonest first, and
 * past, most recent first. A meeting counts as upcoming until it ends.
 */
export function splitUpcomingAndPast(meetings: Meeting[], now = Date.now()) {
  const hasEnded = (meeting: Meeting) => new Date(meeting.ends_at).getTime() < now;

  return {
    upcoming: meetings.filter((meeting) => !hasEnded(meeting)),
    past: meetings.filter(hasEnded).reverse(),
  };
}

// Display -------------------------------------------------------------------

export function formatMeetingDate(
  meeting: Pick<Meeting, "starts_at" | "timezone">,
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: meeting.timezone,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(meeting.starts_at));
}

export function formatMeetingTime(meeting: Meeting) {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: meeting.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  return `${time.format(new Date(meeting.starts_at))}–${time.format(
    new Date(meeting.ends_at),
  )} · ${TIMEZONES[meeting.timezone]}`;
}

/** Opens Google Calendar with the meeting pre-filled, ready to save. */
export function googleCalendarUrl(meeting: Meeting) {
  // Google expects UTC times like 20261203T140000Z.
  const toGoogle = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", meeting.title);
  url.searchParams.set(
    "dates",
    `${toGoogle(meeting.starts_at)}/${toGoogle(meeting.ends_at)}`,
  );
  url.searchParams.set("ctz", meeting.timezone);
  if (meeting.description) url.searchParams.set("details", meeting.description);
  if (meeting.location) url.searchParams.set("location", meeting.location);

  return url.toString();
}

// Time zone conversion ------------------------------------------------------
// The form collects a date and times "as on the wall clock" in the meeting's
// time zone. These convert between that and the UTC instant stored in the
// database, using only the built-in Intl API.

function wallClockParts(utcMs: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcMs));

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);

  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
    second: get("second"),
  };
}

// How far ahead of UTC the time zone is at this instant, in milliseconds.
function offsetMs(utcMs: number, timeZone: string) {
  const p = wallClockParts(utcMs, timeZone);
  const asIfUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asIfUtc - Math.floor(utcMs / 1000) * 1000;
}

/**
 * "2026-12-03" + "14:00" in Europe/Lisbon → the matching UTC Date.
 * Returns null if the date or time isn't valid.
 */
export function wallClockToUtc(date: string, time: string, timeZone: string) {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const t = /^(\d{2}):(\d{2})$/.exec(time);
  if (!d || !t) return null;

  const [year, month, day] = [Number(d[1]), Number(d[2]), Number(d[3])];
  const [hour, minute] = [Number(t[1]), Number(t[2])];
  if (hour > 23 || minute > 59) return null;

  const naive = Date.UTC(year, month - 1, day, hour, minute);
  // Rejects dates like 31 February, which Date.UTC would roll over.
  if (new Date(naive).getUTCDate() !== day) return null;

  // Two passes so times near a daylight-saving change use the right offset.
  let utc = naive - offsetMs(naive, timeZone);
  utc = naive - offsetMs(utc, timeZone);

  return new Date(utc);
}

/** The reverse: a stored UTC timestamp → { date: "2026-12-03", time: "14:00" }. */
export function utcToWallClock(iso: string, timeZone: string) {
  const p = wallClockParts(new Date(iso).getTime(), timeZone);
  const pad = (n: number) => String(n).padStart(2, "0");

  return {
    date: `${p.year}-${pad(p.month)}-${pad(p.day)}`,
    time: `${pad(p.hour)}:${pad(p.minute)}`,
  };
}
