import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentMember, isApproved } from "@/lib/auth";
import AccountStatusCard from "@/components/AccountStatusCard";
import MembershipError from "@/components/MembershipError";
import SignOutButton from "@/components/SignOutButton";

export default async function PendingApprovalPage() {
  const member = await getCurrentMember();

  // Signed-out visitors have nothing to wait for. Send them to login.
  if (!member.user) {
    redirect("/login");
  }

  if (member.error) {
    return <MembershipError email={member.user.email} />;
  }

  // Already approved: go straight to the portal.
  if (isApproved(member)) {
    redirect("/portal");
  }

  return (
    <AccountStatusCard
      title="Awaiting approval"
      email={member.user.email}
      actions={
        <>
          <Link
            href="/portal"
            className="inline-block rounded-lg bg-[#171352] px-5 py-3 font-bold text-white hover:bg-[#1800ad]"
          >
            Check again
          </Link>
          <Link
            href="/"
            className="inline-block rounded-lg border border-[#171352]/30 px-5 py-3 font-bold text-[#171352] hover:border-[#1800ad] hover:text-[#1800ad]"
          >
            Back to FCS
          </Link>
          <SignOutButton />
        </>
      }
    >
      <p>
        Your email is confirmed. Your FCS membership is waiting for approval
        from an administrator.
      </p>
      <p className="text-sm leading-6 text-[#5b5b5b]">
        Once you&apos;re approved, select &ldquo;Check again&rdquo; or sign in
        to open the member portal.
      </p>
    </AccountStatusCard>
  );
}
