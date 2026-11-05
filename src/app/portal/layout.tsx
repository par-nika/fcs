import type { ReactNode } from "react";
import PortalSidebar from "@/components/PortalSidebar";

export default function PortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f4efea] md:flex">
      <PortalSidebar />

      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  );
}