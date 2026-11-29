import { cn } from "./cn";

type BinderClipProps = {
  placement?: "top-left" | "top-center" | "top-right";
  className?: string;
};

const placements = {
  "top-left": "-top-[18px] left-[22px]",
  "top-center": "-top-[18px] left-1/2 -translate-x-1/2",
  "top-right": "-top-[18px] right-[22px]",
};

/**
 * A black binder clip gripping the top edge of a PaperCard (person cards,
 * pinned prints). Decorative only. Place it inside a `relative` parent.
 */
export default function BinderClip({
  placement = "top-right",
  className,
}: BinderClipProps) {
  return (
    <svg
      aria-hidden="true"
      width="40"
      height="44"
      viewBox="0 0 40 44"
      className={cn("pointer-events-none absolute", placements[placement], className)}
    >
      <path d="M11 20 L15 3 L25 3 L29 20" fill="none" stroke="#a9a9a9" strokeWidth="2.2" />
      <rect x="4" y="18" width="32" height="22" rx="3" fill="#1b1b1b" />
    </svg>
  );
}
