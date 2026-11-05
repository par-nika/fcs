import PortalSection from "@/components/PortalSection";

export default function MeetingsPage() {
  return (
    <PortalSection
      title="Meetings"
      description="Find meeting details, schedules, notes, and attendance."
    >
      <p className="border-t border-[#171352]/15 pt-6 text-[#242424]/70">
        Meeting schedules and records will be available here.
      </p>
    </PortalSection>
  );
}