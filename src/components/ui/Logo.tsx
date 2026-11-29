import Image from "next/image";
import { cn } from "./cn";

/**
 * The FCS logo, always drawn from the official SVGs in public/brand/.
 * Never recreate the logo in code or text: add a new file there instead.
 */

// Intrinsic sizes from each SVG's width/height, used to keep proportions.
const files = {
  monogram: { w: 1042, h: 748 },
  "wordmark-left": { w: 784, h: 160 },
  "wordmark-centre": { w: 734, h: 157 },
  "wordmark-right": { w: 760, h: 170 },
} as const;

const NAME = "Forward's Consulting Society";

type LogoProps = {
  /**
   * monogram: the FCS mark alone.
   * wordmark: the society name alone.
   * lockup: monogram | hairline | left-aligned wordmark (header, footer).
   */
  variant?: "monogram" | "wordmark" | "lockup";
  /** navy on light grounds, white on navy/dark grounds. */
  color?: "navy" | "white";
  /** Text alignment inside the wordmark artwork. */
  align?: "left" | "centre" | "right";
  /** Height in px of the monogram (or of the wordmark when shown alone). */
  height?: number;
  /** Load eagerly; use for the logo in the header. */
  priority?: boolean;
  className?: string;
};

function BrandImage({
  file,
  color,
  height,
  alt,
  priority,
  className,
}: {
  file: keyof typeof files;
  color: "navy" | "white";
  height: number;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const { w, h } = files[file];
  return (
    <Image
      src={`/brand/${file}-${color}.svg`}
      alt={alt}
      width={Math.round((height * w) / h)}
      height={height}
      priority={priority}
      className={cn("block h-auto max-w-full", className)}
    />
  );
}

export default function Logo({
  variant = "lockup",
  color = "navy",
  align = "left",
  height = 48,
  priority,
  className,
}: LogoProps) {
  if (variant === "monogram") {
    return (
      <BrandImage
        file="monogram"
        color={color}
        height={height}
        alt="FCS"
        priority={priority}
        className={className}
      />
    );
  }

  if (variant === "wordmark") {
    return (
      <BrandImage
        file={`wordmark-${align}`}
        color={color}
        height={height}
        alt={NAME}
        priority={priority}
        className={className}
      />
    );
  }

  // Lockup: the wordmark is ~0.8× the monogram height, as on the canvas.
  return (
    <span className={cn("inline-flex items-center gap-3.5", className)}>
      <BrandImage file="monogram" color={color} height={height} alt="" priority={priority} />
      <span
        className={cn(
          "flex border-l pl-4",
          color === "navy" ? "border-navy/30" : "border-off-white/35",
        )}
      >
        <BrandImage
          file="wordmark-left"
          color={color}
          height={Math.round(height * 0.8)}
          alt={NAME}
          priority={priority}
        />
      </span>
    </span>
  );
}
