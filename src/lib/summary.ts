import type { Event } from "@prisma/client";
import type { EventSummary } from "@/components/event-card";
import { dateParts, formatPrice } from "./format";

export function toSummary(e: Event): EventSummary {
  const d = dateParts(e.startsAt);
  return {
    id: e.id,
    title: e.title,
    venue: e.venue,
    price: formatPrice(e.priceCents),
    isFree: e.priceCents === 0,
    day: d.day,
    month: d.month,
    weekday: d.weekday,
    time: d.time,
    startsAt: e.startsAt.toISOString(),
  };
}
