"use client";

import { Button } from "@/components/ui";
import { deleteMinutes } from "./minutes-actions";

/** Delete button for minutes that asks for confirmation first. */
export default function DeleteMinutesButton({
  minutesId,
  meetingId,
}: {
  minutesId: string;
  meetingId: string;
}) {
  return (
    <form
      action={deleteMinutes}
      onSubmit={(event) => {
        if (!window.confirm("Delete these minutes? This can't be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="minutesId" value={minutesId} />
      <input type="hidden" name="meetingId" value={meetingId} />
      <Button
        type="submit"
        variant="secondary"
        className="hover:border-[#b42318] hover:text-[#b42318]"
      >
        Delete minutes
      </Button>
    </form>
  );
}
