import { cn } from "./cn";

type PhotoPlaceholderProps = {
  /**
   * What the real photo should show, without brackets; they are added for
   * you so the placeholder can't be mistaken for content.
   * e.g. "Portrait" → "[Portrait]".
   */
  label: string;
  ratio?: "4/5" | "4/3" | "3/4" | "1/1" | "16/9";
  /** light: on paper/off-white. dark: on navy or material grounds. */
  tone?: "light" | "dark";
  className?: string;
};

// Full class strings so Tailwind can find them when it scans this file.
const ratios = {
  "4/5": "aspect-[4/5]",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
};

const tones = {
  light:
    "bg-[repeating-linear-gradient(135deg,#d6d0c7_0_2px,#cdc6bc_2px_12px)] text-[#3f3b36]",
  dark: "bg-[repeating-linear-gradient(135deg,#7a746d_0_2px,#6e6861_2px_12px)] text-paper",
};

/**
 * A striped stand-in for a photo we don't have yet. Swap it for
 * next/image once FCS supplies the real picture.
 */
export default function PhotoPlaceholder({
  label,
  ratio = "4/5",
  tone = "light",
  className,
}: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={cn(
        "flex w-full items-end p-3",
        ratios[ratio],
        tones[tone],
        className,
      )}
    >
      <span
        className={cn(
          "font-mono text-[11px] uppercase tracking-[0.14em]",
          tone === "dark" && "bg-black/45 px-2.5 py-1.5",
        )}
      >
        [{label}]
      </span>
    </div>
  );
}
