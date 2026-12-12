"use client";

import { useActionState } from "react";
import { createEvent } from "@/app/actions/events";
import { Field, FormError, SubmitButton, TextArea } from "@/components/ui";

export function EventForm() {
  const [state, action, pending] = useActionState(createEvent, undefined);
  const v = state?.values;
  return (
    <form action={action} noValidate className="space-y-5">
      <FormError state={state} />
      <Field label="Title" name="title" defaultValue={v?.title} maxLength={120} placeholder="Sunset Jazz on the Rooftop" />
      <TextArea
        label="Description"
        name="description"
        defaultValue={v?.description}
        rows={4}
        maxLength={5000}
        placeholder="What should people expect?"
      />
      <Field label="Venue" name="venue" defaultValue={v?.venue} placeholder="Skyline Terrace" />
      <Field label="Starts at" name="startsAt" defaultValue={v?.startsAt} type="datetime-local" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Ticket price (USD)"
          name="price"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          defaultValue={v?.price ?? "0"}
          hint="Leave at 0 for a free event"
        />
        <Field label="Capacity" name="capacity" type="number" inputMode="numeric" min={1} step={1} defaultValue={v?.capacity ?? "100"} />
      </div>
      <SubmitButton pending={pending} pendingLabel="Publishing…">
        Publish event
      </SubmitButton>
    </form>
  );
}
