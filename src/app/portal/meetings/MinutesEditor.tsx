"use client";

import { useActionState, useState } from "react";
import Markdown from "@/components/Markdown";
import { Button, cn, fieldInput, fieldLabel, formMessage } from "@/components/ui";
import { MINUTES_MAX_LENGTH } from "@/lib/minutes";
import type { MinutesFormState } from "./minutes-actions";

type MinutesEditorProps = {
  action: (
    state: MinutesFormState,
    formData: FormData,
  ) => Promise<MinutesFormState>;
  initialBody: string;
  /** Published minutes get "Save changes" and "Unpublish" instead of "Save draft" and "Publish". */
  isPublished: boolean;
  cancelHref: string;
};

/** Markdown editor for meeting minutes, with a Write/Preview toggle. */
export default function MinutesEditor(props: MinutesEditorProps) {
  const [state, formAction, isPending] = useActionState(props.action, {});

  // After a failed save, remount the form with what the author typed.
  return (
    <EditorForm
      key={state.attempt ?? "initial"}
      {...props}
      formAction={formAction}
      isPending={isPending}
      error={state.error}
      body={state.body ?? props.initialBody}
    />
  );
}

function EditorForm({
  formAction,
  isPending,
  error,
  body: startingBody,
  isPublished,
  cancelHref,
}: MinutesEditorProps & {
  formAction: (formData: FormData) => void;
  isPending: boolean;
  error?: string;
  body: string;
}) {
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [body, setBody] = useState(startingBody);

  return (
    <form action={formAction} className="max-w-3xl">
      {error && (
        <p role="alert" className={`mb-6 ${formMessage}`}>
          {error}
        </p>
      )}

      <div className="flex gap-1 border-b border-navy/16" role="tablist">
        {(["write", "preview"] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={cn(
              "-mb-px border-b-2 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em]",
              tab === value
                ? "border-navy text-navy"
                : "border-transparent text-muted hover:text-navy",
            )}
          >
            {value === "write" ? "Write" : "Preview"}
          </button>
        ))}
      </div>

      {/* The textarea stays in the form while previewing, so its text is submitted. */}
      <label className={cn(fieldLabel, "mt-5", tab !== "write" && "hidden")}>
        Minutes
        <textarea
          name="body"
          rows={18}
          maxLength={MINUTES_MAX_LENGTH}
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder={"## Attendees\n- …\n\n## Decisions\n1. …\n\n## Actions\n- [Name]: …"}
          className={cn(fieldInput, "font-mono text-sm leading-relaxed")}
        />
      </label>

      {tab === "write" ? (
        <p className="mt-2 text-sm text-muted">
          Formatting: <code># Heading</code>, <code>- bullet</code>,{" "}
          <code>1. numbered</code>, <code>**bold**</code>, <code>*italic*</code>,{" "}
          <code>[link text](https://…)</code>
        </p>
      ) : (
        <div className="mt-5 min-h-48 border border-navy/16 bg-white px-5 py-4">
          {body.trim() ? (
            <Markdown>{body}</Markdown>
          ) : (
            <p className="text-muted">Nothing to preview yet.</p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {isPublished ? (
          <>
            <Button type="submit" name="status" value="published" disabled={isPending}>
              {isPending ? "Saving…" : "Save changes"}
            </Button>
            <Button
              type="submit"
              name="status"
              value="draft"
              variant="secondary"
              disabled={isPending}
            >
              Unpublish
            </Button>
          </>
        ) : (
          <>
            <Button type="submit" name="status" value="published" disabled={isPending}>
              {isPending ? "Saving…" : "Publish"}
            </Button>
            <Button
              type="submit"
              name="status"
              value="draft"
              variant="secondary"
              disabled={isPending}
            >
              Save draft
            </Button>
          </>
        )}
        <Button href={cancelHref} variant="text">
          Cancel
        </Button>
      </div>
    </form>
  );
}
