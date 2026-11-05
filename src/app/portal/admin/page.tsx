import PortalSection from "@/components/PortalSection";

export default function AdminPage() {
  return (
    <PortalSection
      title="Administration"
      description="Manage member access, roles, and portal settings."
    >
      <p className="border-t border-[#171352]/15 pt-6 text-[#242424]/70">
        Administrative tools will be available here.
      </p>
    </PortalSection>
  );
}