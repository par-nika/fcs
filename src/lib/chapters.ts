// FCS chapters. Must match the check constraints in supabase/migrations.
export const CHAPTERS = ["lisbon", "paris", "berlin"] as const;

export type Chapter = (typeof CHAPTERS)[number];

export const CHAPTER_LABELS: Record<Chapter, string> = {
  lisbon: "Lisbon",
  paris: "Paris",
  berlin: "Berlin",
};

export function isChapter(value: unknown): value is Chapter {
  return CHAPTERS.includes(value as Chapter);
}
