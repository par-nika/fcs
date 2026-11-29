/**
 * Shared class names for form fields, so every form looks the same
 * without wrapping inputs in extra components (which would get in the
 * way of each form's own state handling).
 *
 *   <label className={fieldLabel}>
 *     Email
 *     <input className={fieldInput} … />
 *   </label>
 */

/** Mono uppercase label text; wraps its <input>. */
export const fieldLabel =
  "block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted";

/** Square, hairline-bordered input on white. */
export const fieldInput =
  "mt-2 block w-full border border-navy/25 bg-white px-4 py-3 font-sans text-base normal-case tracking-normal text-ink " +
  "placeholder:text-muted/70 outline-none focus:border-blue focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue";

/** Boxed message under or above a form (notices, errors, confirmations). */
export const formMessage =
  "border border-navy/20 bg-white px-4 py-3 text-sm leading-6 text-navy";
