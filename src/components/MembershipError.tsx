import Link from "next/link";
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
          <Link
            href="/portal"
            className="inline-block rounded-lg bg-[#171352] px-5 py-3 font-bold text-white hover:bg-[#1800ad]"
          >
            Try again
          </Link>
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
