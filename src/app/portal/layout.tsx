import { redirect } from "next/navigation";
import { getCurrentMember, isAdmin, isApproved } from "@/lib/auth";
import MembershipError from "@/components/MembershipError";
import PortalSidebar from "@/components/PortalSidebar";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const member = await getCurrentMember();

  // Signed-out visitors go to the login page.
  if (!member.user) {
    redirect("/login");
  }

  // The lookup failed: show an error rather than pretending they're pending.
  if (member.error) {
    return <MembershipError email={member.user.email} />;
  }

  // Only approved members can use the portal. This includes users with no
  // membership row at all.
  if (!isApproved(member)) {
    redirect("/pending-approval");
  }

  return (
    <div className="min-h-screen bg-paper md:flex">
      <PortalSidebar showAdmin={isAdmin(member)} email={member.user.email} />

      <main className="min-w-0 flex-1 px-5 pt-10 pb-18 sm:px-8 md:px-12 md:pt-12">
        {children}
      </main>
    </div>
  );
}
