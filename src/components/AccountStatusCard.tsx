import type { ReactNode } from "react";
import AuthShell from "@/components/AuthShell";

type AccountStatusCardProps = {
  title: string;
  email?: string;
  children: ReactNode;
  actions?: ReactNode;
};

// Centred card for account states outside the portal, such as awaiting
// approval or a failed membership check.
export default function AccountStatusCard({
  title,
  email,
  children,
  actions,
}: AccountStatusCardProps) {
  return (
    <AuthShell width="lg">
      <h1 className="font-heading text-[2.75rem] font-extrabold uppercase leading-[0.95] text-navy">
        {title}
      </h1>

      <div className="mt-4 space-y-4 leading-7 text-ink">{children}</div>

      {email && (
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Signed in as <span className="normal-case tracking-normal">{email}</span>
        </p>
      )}

      {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
    </AuthShell>
  );
}
