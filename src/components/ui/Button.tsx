import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "text";
/** The ground the button sits on: "light" (paper, off-white) or "dark" (navy, leather, concrete). */
type Surface = "light" | "dark";

type CommonProps = {
  variant?: Variant;
  surface?: Surface;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps &
  Omit<ComponentProps<typeof Link>, keyof CommonProps> & { href: string };

type ButtonAsButton = CommonProps &
  Omit<ComponentProps<"button">, keyof CommonProps> & { href?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "inline-flex items-center justify-center gap-2 font-sans text-[15px] font-bold leading-none transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Surface, Record<Variant, string>> = {
  light: {
    primary:
      "min-h-11 bg-navy px-6 py-3.5 text-off-white hover:bg-blue focus-visible:outline-blue",
    secondary:
      "min-h-11 border border-navy px-6 py-3.5 text-navy hover:border-blue hover:text-blue focus-visible:outline-blue",
    text: "border-b border-current pb-1 text-navy hover:text-blue focus-visible:outline-blue",
  },
  dark: {
    primary:
      "min-h-11 bg-off-white px-6 py-3.5 text-navy hover:bg-paper focus-visible:outline-off-white",
    secondary:
      "min-h-11 border border-off-white/55 px-6 py-3.5 text-off-white hover:border-off-white focus-visible:outline-off-white",
    text: "border-b border-current pb-1 text-off-white hover:text-paper focus-visible:outline-off-white",
  },
};

/**
 * The site's button. Pass `href` to get a link styled as a button
 * (uses next/link); leave it out to get a real <button>.
 *
 *   <Button href="/signup">Register</Button>
 *   <Button variant="secondary" href="/login">Member sign in</Button>
 *   <Button variant="text" href="/news">All news</Button>
 *   <Button type="submit">Save</Button>
 */
export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    surface = "light",
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, variants[surface][variant], className);
  const content = (
    <>
      {children}
      {variant === "text" && <span aria-hidden="true">→</span>}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <Link {...(rest as Omit<ButtonAsLink, keyof CommonProps>)} className={classes}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof CommonProps>;
  return (
    <button type="button" {...buttonProps} className={classes}>
      {content}
    </button>
  );
}
