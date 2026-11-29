import { Button } from "@/components/ui";
import AccountStatusCard from "@/components/AccountStatusCard";
import SignOutButton from "@/components/SignOutButton";

// Shown when the membership lookup itself fails, so a database problem is not
// mistaken for "awaiting approval".
export default function MembershipError({ email }: { email?: string }) {
  return (
    <AccountStatusCard
      title="Something went wrong"
      email={email}
      actions={
        <>
          <Button href="/portal">Try again</Button>
          <SignOutButton />
        </>
      }
    >
      <p>
        We couldn&apos;t check your membership just now. Please try again in a
        moment. If this keeps happening, contact an FCS administrator.
      </p>
    </AccountStatusCard>
  );
}
