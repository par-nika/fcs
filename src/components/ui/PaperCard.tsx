import type { ReactNode } from "react";
import { cn } from "./cn";

type PaperCardProps = {
  children: ReactNode;
  /**
   * sheet: white paper with a soft shadow (person cards, today's session).
   * flat: off-white with a hairline navy border (quieter info panels).
   * note: warm paper with a deeper shadow, for notes on material grounds.
   */
  variant?: "sheet" | "flat" | "note";
  /** A slight rotation for pinned/taped notes. Keep it rare. */
  tilt?: "none" | "left" | "right";
  /** default: text cards. print: a tight photo-print frame. none: set your own. */
  padding?: "default" | "print" | "none";
  as?: "div" | "article" | "section" | "aside";
  className?: string;
};

const variants = {
  sheet: "bg-white shadow-paper",
  flat: "border border-navy/16 bg-off-white",
  note: "bg-[#f3f0ea] shadow-print",
};

const paddings = {
  default: "p-6 sm:p-7",
  print: "px-3.5 pt-3.5 pb-6",
  none: "",
};

const tilts = {
  none: "",
  left: "-rotate-[1.2deg]",
  right: "rotate-[1.2deg]",
};

/**
 * A square-cornered piece of paper. It is `relative`, so a PaperClip,
 * BinderClip or Tape placed inside it is positioned against its edges.
 */
export default function PaperCard({
  children,
  variant = "sheet",
  tilt = "none",
  padding = "default",
  as: Tag = "div",
  className,
}: PaperCardProps) {
  return (
    <Tag
      className={cn(
        "relative text-ink",
        paddings[padding],
        variants[variant],
        tilts[tilt],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
