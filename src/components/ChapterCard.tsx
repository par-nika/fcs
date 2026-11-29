import Link from "next/link";

type ChapterCardProps = {
  name: string;
  /** Line under the city tile, e.g. "Chapter lead — [Name]". */
  detail: string;
  /** When set, the whole card is a link with a "Visit →" cue. */
  href?: string;
};

/**
 * Tall city card for dark (concrete) bands. Used on the homepage and
 * the Chapters page. The striped tile stands in for a city photo.
 */
export default function ChapterCard({ name, detail, href }: ChapterCardProps) {
  const body = (
    <>
      <div className="flex aspect-[3/4] flex-col justify-between bg-[repeating-linear-gradient(135deg,#575450_0_2px,#4d4a46_2px_12px)] p-5 sm:p-6">
        <span
          aria-hidden="true"
          className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/90"
        >
          [City photo — {name}]
        </span>
        <h3 className="font-heading text-[clamp(3.5rem,6vw,4.75rem)] font-extrabold uppercase leading-[0.85]">
          {name}
        </h3>
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-4.5 sm:px-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/80">
          {detail}
        </span>
        {href && (
          <span className="shrink-0 text-sm font-bold group-hover:underline">
            Visit <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </>
  );

  const card = "block h-full bg-[#1d1c1b] text-off-white shadow-print";

  if (href) {
    return (
      <Link
        href={href}
        className={`group ${card} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-off-white`}
      >
        {body}
      </Link>
    );
  }

  return <article className={card}>{body}</article>;
}
