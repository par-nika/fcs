import type { ReactNode } from "react";
import { cn } from "./cn";

type KickerProps = {
  children: ReactNode;
  /** blue: default on light grounds. ink/muted: quieter metadata. light: on dark grounds. */
  tone?: "blue" | "ink" | "muted" | "light";
  /** Adds the short hairline underneath, as in "File Nº 01 — The society". */
  rule?: boolean;
  as?: "p" | "span" | "div" | "h2" | "h3";
  className?: string;
};

const tones = {
  blue: "text-blue",
  ink: "text-ink",
  muted: "text-muted",
  light: "text-paper/80",
};

/**
 * The small Fira Code uppercase label that sits above headings
 * ("What we do", "The people") or carries metadata ("Nº 01 · Lisbon").
 */
export default function Kicker({
  children,
  tone = "blue",
  rule = false,
  as: Tag = "p",
  className,
}: KickerProps) {
  return (
    <Tag
      className={cn(
        "font-mono text-xs font-medium uppercase tracking-[0.14em]",
        tones[tone],
        rule && "inline-block border-b border-current/40 pb-2",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
