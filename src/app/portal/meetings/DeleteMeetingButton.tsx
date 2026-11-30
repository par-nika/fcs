"use client";

import { Button } from "@/components/ui";
import { deleteMeeting } from "./actions";

/** Delete button that asks for confirmation first. */
export default function DeleteMeetingButton({ meetingId }: { meetingId: string }) {
  return (
    <form
      action={deleteMeeting}
      onSubmit={(event) => {
        if (!window.confirm("Delete this meeting? This can't be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="meetingId" value={meetingId} />
      <Button
        type="submit"
        variant="secondary"
        className="hover:border-[#b42318] hover:text-[#b42318]"
      >
        Delete
      </Button>
    </form>
  );
}
