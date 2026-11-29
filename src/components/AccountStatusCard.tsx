import type { ReactNode } from "react";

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
    <main className="flex min-h-screen items-center justify-center bg-[#f4efea] px-6 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-[#f8f7f2] p-8 shadow-sm">
        <h1 className="font-heading text-4xl text-[#171352]">{title}</h1>

        <div className="mt-4 space-y-4 leading-7 text-[#242424]">
          {children}
        </div>

        {email && (
          <p className="mt-4 text-sm text-[#5b5b5b]">Signed in as {email}</p>
        )}

        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </main>
  );
}
