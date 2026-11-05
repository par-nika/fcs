import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PortalSidebar from "@/components/PortalSidebar";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect signed-out visitors to the login page.
  if (!user) {
    redirect("/login");
  }

  // Check the user's membership approval status.
  const { data: membership, error } = await supabase
    .from("memberships")
    .select("status")
    .eq("user_id", user.id)
    .maybeSingle();

  // If the membership cannot be found or queried, deny portal access.
  if (error || !membership) {
    redirect("/pending-approval");
  }

  // Only approved members can access the portal.
  if (membership.status !== "approved") {
    redirect("/pending-approval");
  }

  return (
    <div className="min-h-screen bg-[#f4efea] md:flex">
      <PortalSidebar />

      <main className="min-w-0 flex-1 p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}