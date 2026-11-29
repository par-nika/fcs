import { redirect } from "next/navigation";
import PortalSection from "@/components/PortalSection";
import {
  getCurrentMember,
  isAdmin,
  type MembershipRole,
  type MembershipStatus,
} from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { approveMember, removeMember } from "./actions";

type MemberRow = {
  user_id: string;
  email: string;
  status: MembershipStatus;
  role: MembershipRole;
  created_at: string;
};

const errorMessages: Record<string, string> = {
  invalid: "That request wasn't valid. Please try again.",
  self: "You can't remove your own access.",
  update: "The change couldn't be saved. Please try again.",
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default async function AdminPage(props: PageProps<"/portal/admin">) {
  const member = await getCurrentMember();

  // The portal layout has already checked the user is approved. This page
  // also needs admin rights.
  if (!member.user || !isAdmin(member)) {
    redirect("/portal/dashboard");
  }

  const { error: errorKey } = await props.searchParams;
  const errorMessage =
    typeof errorKey === "string" ? errorMessages[errorKey] : undefined;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("memberships")
    .select("user_id, email, status, role, created_at")
    .order("created_at", { ascending: true })
    .returns<MemberRow[]>();

  if (error) {
    console.error("Failed to load memberships", {
      code: error.code,
      message: error.message,
    });
  }

  const members = data ?? [];
  const pending = members.filter((row) => row.status === "pending");
  const approved = members.filter((row) => row.status === "approved");

  return (
    <PortalSection
      title="Administration"
      description="Approve new members and manage who can access the portal."
    >
      {errorMessage && (
        <p
          role="alert"
          className="mb-8 rounded-lg border border-[#b42318]/30 bg-[#fef3f2] px-4 py-3 text-sm text-[#b42318]"
        >
          {errorMessage}
        </p>
      )}

      {error ? (
        <p role="alert" className="text-[#b42318]">
          Members couldn&apos;t be loaded. Please refresh the page.
        </p>
      ) : (
        <>
          <MemberList
            title="Awaiting approval"
            emptyText="No one is waiting for approval."
            rows={pending}
            currentUserId={member.user.id}
            action={approveMember}
            actionLabel="Approve"
            primary
          />

          <MemberList
            title="Approved members"
            emptyText="No approved members yet."
            rows={approved}
            currentUserId={member.user.id}
            action={removeMember}
            actionLabel="Remove"
          />
        </>
      )}
    </PortalSection>
  );
}

type MemberListProps = {
  title: string;
  emptyText: string;
  rows: MemberRow[];
  currentUserId: string;
  action: (formData: FormData) => Promise<void>;
  actionLabel: string;
  primary?: boolean;
};

function MemberList({
  title,
  emptyText,
  rows,
  currentUserId,
  action,
  actionLabel,
  primary = false,
}: MemberListProps) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-[#171352]">
        {title} <span className="font-normal text-[#242424]/60">({rows.length})</span>
      </h2>

      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-[#242424]/70">{emptyText}</p>
      ) : (
        <ul className="mt-4 divide-y divide-[#171352]/10 border border-[#171352]/15 bg-[#f8f7f2]">
          {rows.map((row) => {
            const isSelf = row.user_id === currentUserId;

            return (
              <li
                key={row.user_id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="break-all font-semibold text-[#171352]">
                    {row.email}
                    {row.role === "admin" && (
                      <span className="ml-2 rounded-full bg-[#171352]/10 px-2 py-0.5 text-xs font-semibold text-[#171352]">
                        Admin
                      </span>
                    )}
                    {isSelf && (
                      <span className="ml-2 text-xs font-normal text-[#242424]/60">
                        (you)
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-[#242424]/60">
                    Signed up {dateFormat.format(new Date(row.created_at))}
                  </p>
                </div>

                {!isSelf && (
                  <form action={action}>
                    <input type="hidden" name="userId" value={row.user_id} />
                    <button
                      type="submit"
                      className={
                        primary
                          ? "rounded-lg bg-[#171352] px-4 py-2 text-sm font-bold text-white hover:bg-[#1800ad]"
                          : "rounded-lg border border-[#171352]/30 px-4 py-2 text-sm font-bold text-[#171352] hover:border-[#b42318] hover:text-[#b42318]"
                      }
                    >
                      {actionLabel}
                    </button>
                  </form>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
