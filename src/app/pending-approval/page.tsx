import { redirect } from "next/navigation";
import { Button } from "@/components/ui";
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
          <Button href="/portal">Check again</Button>
          <Button href="/" variant="secondary">
            Back to FCS
          </Button>
          <SignOutButton />
        </>
      }
    >
      <p>
        Your email is confirmed. Your FCS membership is waiting for approval
        from an administrator.
      </p>
      <p className="text-sm leading-6 text-muted">
        Once you&apos;re approved, select &ldquo;Check again&rdquo; or sign in
        to open the member portal.
      </p>
    </AccountStatusCard>
  );
}
