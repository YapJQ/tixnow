"use client";

import Link from "next/link";
import { ArrowRight, Pin } from "@/components/icons";
import { posterStyle } from "@/lib/poster";
import { LikeButton } from "./motion/like-button";
import { TiltCard } from "./motion/tilt-card";

export type EventSummary = {
  id: string;
  title: string;
  venue: string;
  price: string;
  isFree: boolean;
  day: string;
  month: string;
  weekday: string;
  time: string;
  startsAt: string; // ISO
};

export function EventCard({ event, index = 0 }: { event: EventSummary; index?: number }) {
  return (
    <TiltCard className="fade-up h-full" max={7} style={{ ["--i" as string]: index }}>
      <Link
        href={`/events/${event.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl bg-surface shadow-sm ring-1 ring-line transition-shadow duration-300 hover:shadow-2xl hover:shadow-brand/15"
      >
        <div className="poster flex aspect-[16/10] items-end justify-between p-5 text-white" style={posterStyle(event.id)}>
          <div className="leading-none drop-shadow-sm" style={{ transform: "translateZ(30px)" }}>
            <p className="font-display text-6xl font-extrabold tracking-tighter">{event.day}</p>
            <p className="mt-1 text-sm font-semibold tracking-[0.2em] uppercase opacity-90">
              {event.month} · {event.weekday}
            </p>
          </div>
          <span className="rounded-full bg-black/25 px-3 py-1 text-sm font-semibold backdrop-blur">{event.time}</span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl leading-tight font-bold tracking-tight text-balance">{event.title}</h3>
          <p className="mt-2 flex items-center gap-1.5 text-muted">
            <Pin width={16} height={16} /> {event.venue}
          </p>
          <div className="mt-auto flex items-center justify-between pt-5">
            <span
              className={`rounded-full px-3 py-1 text-sm font-bold ${
                event.isFree ? "bg-lime text-[#15121f]" : "bg-brand-soft text-brand"
              }`}
            >
              {event.price}
            </span>
            <span className="more-link text-sm text-ink">
              <span className="more-label">View event</span>
              <ArrowRight width={16} height={16} className="more-arrow" />
            </span>
          </div>
        </div>
      </Link>
        <div className="absolute top-4 right-4" style={{ transform: "translateZ(40px)" }}>
          <LikeButton eventId={event.id} title={event.title} />
        </div>
    </TiltCard>
  );
}
