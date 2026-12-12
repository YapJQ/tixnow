"use client";

import { useMemo, useRef, useState } from "react";
import { Search, X } from "@/components/icons";
import { EventCard, type EventSummary } from "./event-card";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "week", label: "This week" },
  { id: "free", label: "Free" },
] as const;
type FilterId = (typeof FILTERS)[number]["id"];

export function EventBrowser({ events }: { events: EventSummary[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterId>("all");
  const [clearing, setClearing] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const weekFromNow = Date.now() + 7 * 24 * 60 * 60 * 1000;
    return events.filter((e) => {
      if (filter === "free" && !e.isFree) return false;
      if (filter === "week" && new Date(e.startsAt).getTime() > weekFromNow) return false;
      return !q || e.title.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q);
    });
  }, [events, query, filter]);

  function clear() {
    setClearing(true);
    setTimeout(() => {
      setQuery("");
      setClearing(false);
      input.current?.focus();
    }, 300);
  }

  return (
    <section id="events" className="scroll-mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Upcoming events</h2>
          <p className="mt-1 text-muted">
            {shown.length} of {events.length} {events.length === 1 ? "event" : "events"}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex gap-1 rounded-full bg-ink/5 p-1" role="radiogroup" aria-label="Filter events">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="radio"
                aria-checked={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-10 rounded-full px-4 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                  filter === f.id ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <label className="relative block sm:w-72">
            <span className="sr-only">Search events</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
            <input
              ref={input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && query && clear()}
              placeholder="Search events or venues"
              className={`input !rounded-full !pr-12 !pl-12 ${clearing ? "dissolve" : ""}`}
            />
            {query && !clearing && (
              <button
                type="button"
                onClick={clear}
                aria-label="Clear search"
                className="boing absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-ink/5 hover:text-ink"
              >
                <X width={18} height={18} />
              </button>
            )}
          </label>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="mt-8 rounded-3xl border-2 border-dashed border-line p-12 text-center">
          <p className="font-display text-xl font-bold">Nothing matches that</p>
          <p className="mt-1 text-muted">Try another search, or clear the filters.</p>
          <button
            onClick={() => {
              setFilter("all");
              setQuery("");
            }}
            className="btn btn-ink mt-5"
          >
            Show all events
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((e, i) => (
            <li key={e.id}>
              <EventCard event={e} index={i} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
