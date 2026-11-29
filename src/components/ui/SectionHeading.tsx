import type { ReactNode } from "react";
import Kicker from "./Kicker";
import { cn } from "./cn";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  /** light: on paper/off-white. dark: on navy or material grounds. */
  tone?: "light" | "dark";
  /** large: the heavier display size used on dark bands. */
  size?: "default" | "large";
  as?: "h1" | "h2";
  /** Optional intro paragraph under the title. */
  children?: ReactNode;
  /** Optional link/button shown to the right on wide screens (e.g. "All news →"). */
  action?: ReactNode;
  className?: string;
};

/**
 * The kicker + uppercase heading pair that opens most sections.
 */
export default function SectionHeading({
  kicker,
  title,
  tone = "light",
  size = "default",
  as: Tag = "h2",
  children,
  action,
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  const heading = (
    <div className="max-w-2xl">
      <Kicker tone={dark ? "light" : "blue"} className="mb-4">
        {kicker}
      </Kicker>
      <Tag
        className={cn(
          "font-heading uppercase text-balance",
          size === "large"
            ? "text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.94] font-extrabold"
            : "text-[clamp(2.5rem,4.4vw,3.75rem)] leading-[0.96] font-bold",
          dark ? "text-off-white" : "text-navy",
        )}
      >
        {title}
      </Tag>
      {children && (
        <div
          className={cn(
            "mt-4 leading-relaxed",
            dark ? "text-paper/85" : "text-muted",
          )}
        >
          {children}
        </div>
      )}
    </div>
  );

  if (!action) return <div className={className}>{heading}</div>;

  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-6 gap-y-5",
        className,
      )}
    >
      {heading}
      <div className="shrink-0">{action}</div>
    </div>
  );
}
