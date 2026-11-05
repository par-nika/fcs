import PortalSection from "@/components/PortalSection";

export default function ProfilePage() {
  return (
    <PortalSection
      title="My profile"
      description="View and manage your member profile and personal information."
    >
      <p className="border-t border-[#171352]/15 pt-6 text-[#242424]/70">
        Member profile details will be available here.
      </p>
    </PortalSection>
  );
}