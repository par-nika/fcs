import type { ReactNode } from "react";
import { PaperCard, PaperClip } from "@/components/ui";

/**
 * A paper-clipped note for sections whose real content hasn't arrived
 * yet. Pass the existing placeholder sentence as children.
 */
export default function ComingSoon({ children }: { children: ReactNode }) {
  return (
    <PaperCard padding="none" className="max-w-xl px-6 pt-12 pb-7 sm:px-7">
      <PaperClip />
      <p className="font-typewriter text-lg leading-relaxed uppercase tracking-[0.06em] text-ink">
        {children}
      </p>
    </PaperCard>
  );
}
