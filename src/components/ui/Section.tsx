import type { ReactNode } from "react";
import { cn } from "./cn";

export type SectionTone =
  | "paper"
  | "off-white"
  | "navy"
  | "leather"
  | "concrete"
  | "wall";

type SectionProps = {
  children: ReactNode;
  /** The band's ground. Use at most one material (leather/concrete/wall) per section. */
  tone?: SectionTone;
  /** Vertical rhythm. "default" for page sections, "compact" for small bands. */
  spacing?: "default" | "compact" | "none";
  /** Hairline navy rule along the top edge, to separate two light bands. */
  rule?: boolean;
  id?: string;
  as?: "section" | "div" | "header" | "footer";
  className?: string;
  /** Classes for the inner, width-limited container. */
  innerClassName?: string;
};

const tones: Record<SectionTone, string> = {
  paper: "bg-paper text-ink",
  "off-white": "bg-off-white text-ink",
  navy: "bg-navy text-off-white",
  leather: "ground-leather text-off-white",
  concrete: "ground-concrete text-off-white",
  wall: "ground-wall text-ink",
};

const spacings = {
  default: "py-20 md:py-28",
  compact: "py-12 md:py-16",
  none: "",
};

/**
 * A full-width band with a centred content column (max 1240px, 20px
 * side gutters on phones, 40px from `sm` up). Every page section should
 * use this so widths and spacing stay consistent.
 */
export default function Section({
  children,
  tone = "paper",
  spacing = "default",
  rule = false,
  id,
  as: Tag = "section",
  className,
  innerClassName,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(tones[tone], rule && "border-t border-navy/12", className)}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-site px-5 sm:px-10",
          spacings[spacing],
          innerClassName,
        )}
      >
        {children}
      </div>
    </Tag>
  );
}
