import { redirect } from "next/navigation";
import PortalSection from "@/components/PortalSection";
import { getCurrentMember, isApproved } from "@/lib/auth";
import { CHAPTER_TIMEZONES } from "@/lib/meetings";
import MeetingForm from "../MeetingForm";
import { createMeeting } from "../actions";

export default async function NewMeetingPage() {
  const member = await getCurrentMember();
  if (!isApproved(member)) redirect("/pending-approval");

  // Start with the organiser's own chapter and time zone; they can change both.
  const chapter = member.membership.chapter;

  return (
    <PortalSection
      title="Organise a meeting"
      description="Choose who the meeting is for. Only members of that chapter will see it. Choose “All chapters” to include everyone."
    >
      <MeetingForm
        action={createMeeting}
        submitLabel="Create meeting"
        cancelHref="/portal/meetings"
        initialValues={{
          title: "",
          audience: chapter ?? "all",
          timezone: chapter ? CHAPTER_TIMEZONES[chapter] : "Europe/Lisbon",
          date: "",
          start: "",
          end: "",
          location: "",
          description: "",
        }}
      />
    </PortalSection>
  );
}
