import Link from "next/link";
import type { ReactNode } from "react";
import { Logo, PaperCard, Tape } from "@/components/ui";

type AuthShellProps = {
  children: ReactNode;
  /** md for sign-in/registration forms, lg for account status messages. */
  width?: "md" | "lg";
};

const widths = {
  md: "max-w-md",
  lg: "max-w-lg",
};

/**
 * Full-screen frame for the pages outside the public site and portal
 * (login, signup, account status): a taped paper card on the leather
 * ground, with the logo at the top linking back to the homepage.
 * Styling only; each page keeps its own logic.
 */
export default function AuthShell({ children, width = "md" }: AuthShellProps) {
  return (
    <main className="ground-leather flex min-h-screen items-center justify-center px-5 py-16 sm:px-6">
      <PaperCard
        variant="note"
        padding="none"
        className={`w-full ${widths[width]} px-6 pt-12 pb-9 sm:px-10 sm:pt-14 sm:pb-10`}
      >
        <Tape />

        <Link
          href="/"
          className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        >
          <Logo variant="lockup" height={40} priority />
        </Link>

        <div className="mt-9 border-t border-navy pt-8">{children}</div>
      </PaperCard>
    </main>
  );
}
