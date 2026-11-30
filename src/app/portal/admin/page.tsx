import { redirect } from "next/navigation";
import PortalSection from "@/components/PortalSection";
import { Button, Kicker } from "@/components/ui";
import {
  getCurrentMember,
  isAdmin,
  type MembershipRole,
  type MembershipStatus,
} from "@/lib/auth";
import { CHAPTERS, CHAPTER_LABELS, type Chapter } from "@/lib/chapters";
import { createClient } from "@/lib/supabase/server";
import { approveMember, changeChapter, removeMember } from "./actions";

type MemberRow = {
  user_id: string;
  email: string;
  status: MembershipStatus;
  role: MembershipRole;
  chapter: Chapter | null;
  created_at: string;
};

const errorMessages: Record<string, string> = {
  invalid: "That request wasn't valid. Please try again.",
  chapter: "Choose a chapter first.",
  self: "You can't remove your own access.",
  update: "The change couldn't be saved. Please try again.",
};

// A shorter dropdown than the shared fieldInput, to sit beside a button.
const compactSelect =
  "min-h-11 border border-navy/25 bg-white px-3 text-sm text-ink outline-none focus:border-blue focus-visible:outline-2 focus-visible:outline-blue";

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
    .select("user_id, email, status, role, chapter, created_at")
    .order("created_at", { ascending: true })
    .overrideTypes<MemberRow[], { merge: false }>();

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
      description="Approve new members, set their chapter, and manage who can access the portal."
    >
      {errorMessage && (
        <p
          role="alert"
          className="mb-8 border border-[#b42318]/40 bg-white px-4 py-3 text-sm text-[#b42318]"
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
            kind="pending"
          />

          <MemberList
            title="Approved members"
            emptyText="No approved members yet."
            rows={approved}
            currentUserId={member.user.id}
            kind="approved"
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
  kind: "pending" | "approved";
};

function MemberList({
  title,
  emptyText,
  rows,
  currentUserId,
  kind,
}: MemberListProps) {
  return (
    <section className="mb-14">
      <h2 className="font-heading text-[34px] font-bold uppercase leading-none text-navy">
        {title} <span className="font-normal text-muted">({rows.length})</span>
      </h2>

      {rows.length === 0 ? (
        <p className="mt-4 text-muted">{emptyText}</p>
      ) : (
        <ul className="mt-6 divide-y divide-navy/12 border border-navy/16 bg-off-white">
          {rows.map((row) => (
            <MemberRowItem
              key={row.user_id}
              row={row}
              isSelf={row.user_id === currentUserId}
              kind={kind}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

function MemberRowItem({
  row,
  isSelf,
  kind,
}: {
  row: MemberRow;
  isSelf: boolean;
  kind: "pending" | "approved";
}) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
      <div className="min-w-0">
        <p className="break-all font-bold text-navy">
          {row.email}
          {isSelf && <span className="ml-2 font-normal text-muted">(you)</span>}
        </p>
        <Kicker tone="muted" className="mt-1">
          {row.role === "admin" && "Admin · "}
          {row.chapter ? CHAPTER_LABELS[row.chapter] : "No chapter"} · Signed
          up {dateFormat.format(new Date(row.created_at))}
        </Kicker>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Pending: choose chapter + Approve. Approved: change chapter. */}
        <form
          action={kind === "pending" ? approveMember : changeChapter}
          className="flex items-center gap-2"
        >
          <input type="hidden" name="userId" value={row.user_id} />
          <label>
            <span className="sr-only">Chapter for {row.email}</span>
            <select
              name="chapter"
              required
              defaultValue={row.chapter ?? ""}
              className={compactSelect}
            >
              <option value="" disabled>
                Chapter…
              </option>
              {CHAPTERS.map((value) => (
                <option key={value} value={value}>
                  {CHAPTER_LABELS[value]}
                </option>
              ))}
            </select>
          </label>
          <Button
            type="submit"
            variant={kind === "pending" ? "primary" : "secondary"}
          >
            {kind === "pending" ? "Approve" : "Save"}
          </Button>
        </form>

        {kind === "approved" && !isSelf && (
          <form action={removeMember}>
            <input type="hidden" name="userId" value={row.user_id} />
            <Button
              type="submit"
              variant="secondary"
              className="hover:border-[#b42318] hover:text-[#b42318]"
            >
              Remove
            </Button>
          </form>
        )}
      </div>
    </li>
  );
}
