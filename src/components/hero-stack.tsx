import Link from "next/link";
import { posterStyle } from "@/lib/poster";
import type { EventSummary } from "./event-card";

/** Three upcoming events as a fanned stack of tickets that spreads on hover. */
export function HeroStack({ events }: { events: EventSummary[] }) {
  const cards = events.slice(0, 3);
  const filler = ["your-next-night", "something-new", "see-you-there"];
  while (cards.length < 3) {
    const id = filler[cards.length];
    cards.unshift({ id, title: "Your event here", venue: "Anywhere", price: "", isFree: false, day: "", month: "", weekday: "", time: "", startsAt: "" });
  }
  // The soonest event sits on top (last child).
  const ordered = [cards[2], cards[1], cards[0]];

  return (
    <div className="card-stack relative mx-auto grid h-[400px] w-[280px] place-items-center sm:w-[300px]">
      {ordered.map((e) => {
        const real = Boolean(e.day);
        const inner = (
          <>
            <div className="poster flex h-[58%] flex-col justify-between p-5 text-white" style={posterStyle(e.id)}>
              <span className="self-start rounded-full bg-black/25 px-3 py-1 text-xs font-bold tracking-widest uppercase backdrop-blur">
                Admit one
              </span>
              {real && (
                <div className="leading-none">
                  <p className="font-display text-7xl font-extrabold tracking-tighter">{e.day}</p>
                  <p className="mt-1 text-sm font-semibold tracking-[0.2em] uppercase">
                    {e.month} · {e.time}
                  </p>
                </div>
              )}
            </div>
            <div className="mx-4 border-t-2 border-dashed border-line" />
            <div className="p-5">
              <p className="font-display text-lg leading-tight font-bold text-balance">{e.title}</p>
              <p className="mt-1 truncate text-sm text-muted">{e.venue}</p>
              {real && (
                <div className="mt-4 flex items-center justify-between">
                  <span className={`rounded-full px-3 py-1 text-sm font-bold ${e.isFree ? "bg-lime text-[#15121f]" : "bg-brand-soft text-brand"}`}>
                    {e.price}
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-muted uppercase">{e.weekday}</span>
                </div>
              )}
            </div>
          </>
        );
        const cls =
          "ticket-notch absolute inset-0 overflow-hidden rounded-3xl bg-surface shadow-2xl shadow-black/20 ring-1 ring-line";
        const style = { ["--notch-y" as string]: "58%" };
        return real ? (
          <Link key={e.id} href={`/events/${e.id}`} className={cls} style={style} aria-label={e.title}>
            {inner}
          </Link>
        ) : (
          <div key={e.id} className={cls} style={style} aria-hidden>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
