export function formatPrice(cents: number) {
  if (cents === 0) return "Free";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

export function formatDate(d: Date) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(d);
}

/** Pieces for a poster-style date badge, e.g. { day: "19", month: "Dec", weekday: "Sat", time: "7:00 PM" }. */
export function dateParts(d: Date) {
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", o).format(d);
  return {
    day: f({ day: "numeric" }),
    month: f({ month: "short" }),
    weekday: f({ weekday: "short" }),
    longDate: f({ weekday: "long", month: "long", day: "numeric", year: "numeric" }),
    time: f({ hour: "numeric", minute: "2-digit" }),
  };
}
