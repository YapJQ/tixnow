import Link from "next/link";
import { EventBrowser } from "@/components/event-browser";
import { HeroStack } from "@/components/hero-stack";
import { ArrowRight, Sparkles } from "@/components/icons";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { TextReveal } from "@/components/text-reveal";
import { Welcome } from "@/components/welcome";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { toSummary } from "@/lib/summary";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [rows, user] = await Promise.all([
    db.event.findMany({
      where: { startsAt: { gte: new Date() } },
      orderBy: { startsAt: "asc" },
      take: 50,
    }),
    getCurrentUser(),
  ]);
  const events = rows.map(toSummary);
  const stats = [
    { value: events.length, label: "upcoming events" },
    { value: new Set(rows.map((e) => e.venue)).size, label: "venues" },
    { value: events.filter((e) => e.isFree).length, label: "free to attend" },
  ];

  return (
    <>
      <Welcome name={user?.name} />
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{ background: "radial-gradient(closest-side, var(--brand-soft), transparent)" }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:pt-20">
          <div>
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-semibold">
              <Sparkles width={16} height={16} className="text-hot" />
              Tickets in a tap. QR at the door.
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[0.95] font-extrabold tracking-tighter sm:text-7xl">
              <TextReveal text="Tickets for the nights you'll talk about." highlight={["talk", "about."]} />
            </h1>
            <p className="fade-up mt-6 max-w-lg text-lg text-muted" style={{ ["--i" as string]: 6 }}>
              Gigs, film nights, meetups and markets near you. Find something good, grab your spot, and just show
              your phone at the door.
            </p>
            <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ ["--i" as string]: 8 }}>
              <a href="#events" className="btn btn-primary group !min-h-14 !px-7 text-base">
                Browse events
                <ArrowRight className="transition-transform duration-300 ease-[var(--ease-spring)] group-hover:translate-x-1" />
              </a>
              <Link href={user ? "/events/new" : "/signup"} className="btn btn-ghost !min-h-14 border border-line !px-7 text-base">
                Host an event
              </Link>
            </div>
            <dl className="fade-up mt-12 flex gap-10" style={{ ["--i" as string]: 10 }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-4xl font-extrabold tracking-tight">
                    <AnimatedNumber value={s.value} />
                  </dd>
                  <dd className="text-sm text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="fade-up" style={{ ["--i" as string]: 4 }}>
            <HeroStack events={events} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        {events.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-line p-14 text-center">
            <p className="font-display text-2xl font-bold">No upcoming events yet</p>
            <p className="mt-2 text-muted">Be the first to put something on.</p>
            <Link href="/events/new" className="btn btn-primary mt-6">
              Create an event
            </Link>
          </div>
        ) : (
          <EventBrowser events={events} />
        )}
      </div>
    </>
  );
}
