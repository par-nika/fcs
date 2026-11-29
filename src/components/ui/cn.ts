/** Joins class names, skipping false/null/undefined. Keeps JSX readable. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
