"use client";

import { useState } from "react";
import { Minus, Plus, Ticket } from "@/components/icons";
import { AnimatedNumber } from "./motion/animated-number";

function money(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

/**
 * Ticket stub with a quantity picker. Checkout isn't built yet, so the
 * buy button stays disabled and says so.
 */
export function TicketPanel({ priceCents, capacity }: { priceCents: number; capacity: number }) {
  const [qty, setQty] = useState(1);
  const max = Math.min(10, capacity);
  const free = priceCents === 0;

  return (
    <div className="rounded-3xl bg-surface shadow-xl shadow-black/5 ring-1 ring-line">
      <div className="p-6">
        <p className="text-sm font-medium text-muted">{free ? "Entry" : "Price per ticket"}</p>
        <p className="mt-1 font-display text-4xl font-extrabold tracking-tight">{free ? "Free" : money(priceCents)}</p>

        <div className="mt-6 flex items-center justify-between">
          <span className="font-medium">Tickets</span>
          <div className="flex items-center gap-1 rounded-full border border-line p-1">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              aria-label="One fewer ticket"
              className="btn !min-h-10 !w-10 !p-0 hover:bg-ink/5 disabled:opacity-30"
            >
              <Minus width={18} height={18} />
            </button>
            <span className="w-8 text-center text-lg font-bold" aria-live="polite">
              <AnimatedNumber value={qty} />
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(max, q + 1))}
              disabled={qty >= max}
              aria-label="One more ticket"
              className="btn !min-h-10 !w-10 !p-0 hover:bg-ink/5 disabled:opacity-30"
            >
              <Plus width={18} height={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-6 border-t-2 border-dashed border-line" aria-hidden />

      <div className="p-6">
        <div className="flex items-baseline justify-between">
          <span className="text-muted">Total</span>
          <span className="font-display text-2xl font-bold">
            {free ? "Free" : <AnimatedNumber value={money(priceCents * qty)} />}
          </span>
        </div>
        <button
          type="button"
          disabled
          className="btn btn-primary mt-5 w-full !min-h-14 text-lg opacity-60"
          title="Ticket checkout is the next thing being built"
        >
          <Ticket /> Checkout opens soon
        </button>
        <p className="mt-3 text-center text-sm text-muted">{capacity.toLocaleString()} tickets in total</p>
      </div>
    </div>
  );
}
