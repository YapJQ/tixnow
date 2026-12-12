import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { EventForm } from "./event-form";

export default async function NewEventPage() {
  if (!(await getCurrentUser())) redirect("/login");
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="fade-up font-display text-4xl font-extrabold tracking-tighter sm:text-5xl">Create an event</h1>
      <p className="fade-up mt-2 text-muted" style={{ ["--i" as string]: 1 }}>
        The basics are all you need. You can share the link as soon as it&apos;s live.
      </p>
      <div className="fade-up mt-8 rounded-3xl bg-surface p-6 ring-1 ring-line sm:p-8" style={{ ["--i" as string]: 2 }}>
        <EventForm />
      </div>
    </div>
  );
}
