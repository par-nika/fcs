import { notFound, redirect } from "next/navigation";
import PortalSection from "@/components/PortalSection";
import { getCurrentMember, isAdmin, isApproved } from "@/lib/auth";
import { MEETING_COLUMNS, utcToWallClock, type Meeting } from "@/lib/meetings";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";
import MeetingForm from "../../MeetingForm";
import { updateMeeting } from "../../actions";

export default async function EditMeetingPage(
  props: PageProps<"/portal/meetings/[id]/edit">,
) {
  const { id } = await props.params;
  if (!isUuid(id)) notFound();

  const member = await getCurrentMember();
  if (!isApproved(member)) redirect("/pending-approval");

  const supabase = await createClient();
  const { data: meeting } = await supabase
    .from("meetings")
    .select(MEETING_COLUMNS)
    .eq("id", id)
    .maybeSingle<Meeting>();

  if (!meeting) notFound();

  // Only the organiser or an admin may edit. The database enforces this too.
  if (!isAdmin(member) && meeting.organizer_id !== member.user.id) {
    redirect(`/portal/meetings/${id}`);
  }

  const start = utcToWallClock(meeting.starts_at, meeting.timezone);
  const end = utcToWallClock(meeting.ends_at, meeting.timezone);

  return (
    <PortalSection
      title="Edit meeting"
      description="Changes are visible to members straight away. Anyone who already added it to their calendar will need to update it there."
    >
      <MeetingForm
        action={updateMeeting.bind(null, meeting.id)}
        submitLabel="Save changes"
        cancelHref={`/portal/meetings/${meeting.id}`}
        initialValues={{
          title: meeting.title,
          audience: meeting.audience,
          timezone: meeting.timezone,
          date: start.date,
          start: start.time,
          end: end.time,
          location: meeting.location ?? "",
          description: meeting.description ?? "",
        }}
      />
    </PortalSection>
  );
}
