"use client";

import { useActionState } from "react";
import { Button, fieldInput, fieldLabel, formMessage } from "@/components/ui";
import { AUDIENCES, AUDIENCE_LABELS, TIMEZONES } from "@/lib/meetings";
import type { MeetingFormState, MeetingFormValues } from "./actions";

type MeetingFormProps = {
  action: (
    state: MeetingFormState,
    formData: FormData,
  ) => Promise<MeetingFormState>;
  initialValues: MeetingFormValues;
  submitLabel: string;
  cancelHref: string;
};

/** Create/edit form for a meeting. Validation happens in the Server Action. */
export default function MeetingForm({
  action,
  initialValues,
  submitLabel,
  cancelHref,
}: MeetingFormProps) {
  const [state, formAction, isPending] = useActionState(action, {});

  // After a failed save, refill the form with what the member typed.
  const values = state.values ?? initialValues;

  return (
    // The key remounts the form when the values change, so the refilled
    // defaults actually show.
    <form
      key={JSON.stringify(values)}
      action={formAction}
      className="max-w-2xl space-y-6"
    >
      {state.error && (
        <p role="alert" className={formMessage}>
          {state.error}
        </p>
      )}

      <label className={fieldLabel}>
        Title
        <input
          name="title"
          required
          maxLength={200}
          defaultValue={values.title}
          className={fieldInput}
        />
      </label>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className={fieldLabel}>
          Who it&apos;s for
          <select
            name="audience"
            required
            defaultValue={values.audience}
            className={fieldInput}
          >
            {AUDIENCES.map((value) => (
              <option key={value} value={value}>
                {AUDIENCE_LABELS[value]}
              </option>
            ))}
          </select>
        </label>

        <label className={fieldLabel}>
          Time zone
          <select
            name="timezone"
            required
            defaultValue={values.timezone}
            className={fieldInput}
          >
            {Object.entries(TIMEZONES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <label className={fieldLabel}>
          Date
          <input
            name="date"
            type="date"
            required
            defaultValue={values.date}
            className={fieldInput}
          />
        </label>

        <label className={fieldLabel}>
          Starts
          <input
            name="start"
            type="time"
            required
            defaultValue={values.start}
            className={fieldInput}
          />
        </label>

        <label className={fieldLabel}>
          Ends
          <input
            name="end"
            type="time"
            required
            defaultValue={values.end}
            className={fieldInput}
          />
        </label>
      </div>

      <label className={fieldLabel}>
        Location
        <input
          name="location"
          maxLength={300}
          defaultValue={values.location}
          placeholder="Room, campus or video link"
          className={fieldInput}
        />
      </label>

      <label className={fieldLabel}>
        Description
        <textarea
          name="description"
          rows={6}
          maxLength={5000}
          defaultValue={values.description}
          placeholder="Agenda, what to prepare, who should come…"
          className={fieldInput}
        />
      </label>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving…" : submitLabel}
        </Button>
        <Button href={cancelHref} variant="secondary">
          Cancel
        </Button>
      </div>
    </form>
  );
}
