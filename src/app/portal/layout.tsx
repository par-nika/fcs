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
    <div className="min-h-screen bg-[#f4efea] md:flex">
      <PortalSidebar showAdmin={isAdmin(member)} />

      <main className="min-w-0 flex-1 p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}
