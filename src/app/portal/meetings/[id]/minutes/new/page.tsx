import { notFound, redirect } from "next/navigation";
import PortalSection from "@/components/PortalSection";
import { getCurrentMember, isApproved } from "@/lib/auth";
import { formatMeetingDate, type Meeting } from "@/lib/meetings";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";
import MinutesEditor from "../../../MinutesEditor";
import { createMinutes } from "../../../minutes-actions";

export default async function NewMinutesPage(
  props: PageProps<"/portal/meetings/[id]/minutes/new">,
) {
  const { id } = await props.params;
  if (!isUuid(id)) notFound();

  const member = await getCurrentMember();
  if (!isApproved(member)) redirect("/pending-approval");

  // Anyone who can see the meeting (RLS) can write minutes for it.
  const supabase = await createClient();
  const { data: meeting } = await supabase
    .from("meetings")
    .select("id, title, starts_at, timezone")
    .eq("id", id)
    .maybeSingle<Pick<Meeting, "id" | "title" | "starts_at" | "timezone">>();

  if (!meeting) notFound();

  return (
    <PortalSection
      title="Write minutes"
      description={`${meeting.title} · ${formatMeetingDate(meeting)}. Save a draft to finish later (only you and admins can see drafts), or publish to share with everyone who can see the meeting.`}
    >
      <MinutesEditor
        action={createMinutes.bind(null, meeting.id)}
        initialBody=""
        isPublished={false}
        cancelHref={`/portal/meetings/${meeting.id}#minutes`}
      />
    </PortalSection>
  );
}
