import { cn } from "./cn";

type TapeProps = {
  size?: "sm" | "md";
  placement?: "top-center" | "top-left" | "top-right";
  className?: string;
};

const sizes = {
  sm: "h-6 w-[90px]",
  md: "h-8 w-[130px]",
};

const placements = {
  "top-center": "-top-3 left-1/2 -translate-x-1/2 -rotate-2",
  "top-left": "-top-3 left-6 -rotate-3",
  "top-right": "-top-3 right-6 rotate-3",
};

/**
 * A strip of dark tape holding a note or print to the ground.
 * Decorative only. Place it inside a `relative` parent.
 */
export default function Tape({
  size = "sm",
  placement = "top-center",
  className,
}: TapeProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute bg-[#141414]/92",
        sizes[size],
        placements[placement],
        className,
      )}
    />
  );
}
