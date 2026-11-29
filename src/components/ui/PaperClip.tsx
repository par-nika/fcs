import { cn } from "./cn";

type PaperClipProps = {
  placement?: "top-left" | "top-right";
  className?: string;
};

const placements = {
  "top-left": "-top-5 left-6",
  "top-right": "-top-5 right-6",
};

/**
 * A wire paper clip hooked over the top edge of a PaperCard.
 * Decorative only (hidden from screen readers). Place it inside a
 * `relative` parent; PaperCard already is one.
 */
export default function PaperClip({
  placement = "top-left",
  className,
}: PaperClipProps) {
  return (
    <svg
      aria-hidden="true"
      width="26"
      height="62"
      viewBox="0 0 26 62"
      fill="none"
      stroke="#9a9a9a"
      strokeWidth="2.2"
      strokeLinecap="round"
      className={cn("pointer-events-none absolute", placements[placement], className)}
    >
      <path d="M8 14v32a5 5 0 0 0 10 0V10a7.5 7.5 0 0 0-15 0v38a10 10 0 0 0 20 0V18" />
    </svg>
  );
}
