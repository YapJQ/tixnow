import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock, Pin } from "@/components/icons";
import { LikeButton } from "@/components/motion/like-button";
import { ShareButton } from "@/components/share-button";
import { TextReveal } from "@/components/text-reveal";
import { TicketPanel } from "@/components/ticket-panel";
import { db } from "@/lib/db";
import { dateParts } from "@/lib/format";
import { posterStyle } from "@/lib/poster";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await db.event.findUnique({
    where: { id },
    include: { organizer: { select: { name: true } } },
  });
  if (!event) notFound();
  const d = dateParts(event.startsAt);
  const host = event.organizer.name;
  const initials = host
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const facts = [
    { icon: Calendar, label: "Date", value: d.longDate },
    { icon: Clock, label: "Time", value: d.time },
    { icon: Pin, label: "Venue", value: event.venue },
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 pt-6 pb-24 sm:px-6">
      <Link href="/" className="more-link group min-h-11 text-sm text-muted hover:text-ink">
        <ArrowRight width={16} height={16} className="rotate-180 transition-transform group-hover:-translate-x-1" />
        <span>All events</span>
      </Link>

      <div
        className="poster fade-up mt-2 flex min-h-[260px] items-end rounded-[2rem] p-6 text-white sm:min-h-[340px] sm:p-10"
        style={posterStyle(event.id)}
      >
        <div className="flex w-full items-end justify-between gap-6">
          <div className="leading-none">
            <p className="font-display text-8xl font-extrabold tracking-tighter sm:text-9xl">{d.day}</p>
            <p className="mt-2 text-lg font-semibold tracking-[0.25em] uppercase">
              {d.month} · {d.weekday}
            </p>
          </div>
          <span className="hidden rounded-full bg-black/25 px-4 py-2 text-sm font-bold tracking-widest uppercase backdrop-blur sm:block">
            Admit one
          </span>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <h1 className="font-display text-4xl leading-[1.02] font-extrabold tracking-tighter text-balance sm:text-6xl">
            <TextReveal text={event.title} />
          </h1>

          <div className="fade-up mt-6 flex items-center gap-3" style={{ ["--i" as string]: 4 }}>
            <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-brand to-hot text-sm font-bold text-white">
              {initials}
            </span>
            <div>
              <p className="text-sm text-muted">Hosted by</p>
              <p className="font-semibold">{host}</p>
            </div>
          </div>

          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className="fade-up rounded-2xl bg-surface p-4 ring-1 ring-line"
                style={{ ["--i" as string]: 5 + i }}
              >
                <dt className="flex items-center gap-2 text-sm text-muted">
                  <f.icon width={16} height={16} /> {f.label}
                </dt>
                <dd className="mt-1 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>

          {event.description && (
            <section className="fade-up mt-10" style={{ ["--i" as string]: 8 }}>
              <h2 className="font-display text-2xl font-bold">About this event</h2>
              <p className="mt-3 max-w-prose text-lg leading-relaxed whitespace-pre-line text-ink/80">{event.description}</p>
            </section>
          )}

          <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ ["--i" as string]: 9 }}>
            <LikeButton eventId={event.id} title={event.title} variant="inline" />
            <ShareButton />
          </div>
        </div>

        <aside className="fade-up lg:sticky lg:top-24 lg:self-start" style={{ ["--i" as string]: 3 }}>
          <TicketPanel priceCents={event.priceCents} capacity={event.capacity} />
        </aside>
      </div>
    </article>
  );
}
