import { notFound, redirect } from "next/navigation";
import PortalSection from "@/components/PortalSection";
import { formMessage } from "@/components/ui";
import { getCurrentMember, isAdmin, isApproved } from "@/lib/auth";
import { MINUTES_COLUMNS, type Minutes } from "@/lib/minutes";
import { createClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/validation";
import DeleteMinutesButton from "../../../../DeleteMinutesButton";
import MinutesEditor from "../../../../MinutesEditor";
import { updateMinutes } from "../../../../minutes-actions";

export default async function EditMinutesPage(
  props: PageProps<"/portal/meetings/[id]/minutes/[minutesId]/edit">,
) {
  const { id, minutesId } = await props.params;
  if (!isUuid(id) || !isUuid(minutesId)) notFound();

  const member = await getCurrentMember();
  if (!isApproved(member)) redirect("/pending-approval");

  const supabase = await createClient();
  const [{ data: minutes }, { data: meeting }] = await Promise.all([
    supabase
      .from("meeting_minutes")
      .select(MINUTES_COLUMNS)
      .eq("id", minutesId)
      .eq("meeting_id", id)
      .maybeSingle<Minutes>(),
    supabase
      .from("meetings")
      .select("title")
      .eq("id", id)
      .maybeSingle<{ title: string }>(),
  ]);

  if (!minutes || !meeting) notFound();

  // Only the author or an admin may edit. The database enforces this too.
  if (minutes.author_id !== member.user.id && !isAdmin(member)) {
    redirect(`/portal/meetings/${id}#minutes`);
  }

  const isPublished = minutes.status === "published";
  const { error } = await props.searchParams;

  return (
    <PortalSection
      title="Edit minutes"
      description={`${meeting.title}. ${
        isPublished
          ? "These minutes are published. Changes are visible straight away. Unpublish to turn them back into a draft."
          : "This is a draft. Only you and admins can see it until you publish."
      }`}
    >
      {error === "delete" && (
        <p role="alert" className={`mb-6 max-w-3xl ${formMessage}`}>
          The minutes couldn&apos;t be deleted. Only the author or an admin can
          delete them.
        </p>
      )}

      <MinutesEditor
        action={updateMinutes.bind(null, minutes.id, id)}
        initialBody={minutes.body}
        isPublished={isPublished}
        cancelHref={`/portal/meetings/${id}#minutes`}
      />

      <div className="mt-12 max-w-3xl border-t border-navy/16 pt-6">
        <DeleteMinutesButton minutesId={minutes.id} meetingId={id} />
      </div>
    </PortalSection>
  );
}
