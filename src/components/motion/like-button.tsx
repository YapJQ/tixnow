"use client";

import { useEffect, useState } from "react";
import { Heart } from "@/components/icons";

const KEY = "tixnow:saved";

function readSaved(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

/**
 * Save-for-later heart. Stored in this browser only (there are no accounts
 * features for it yet). Squashes on press, pops and bursts when saved.
 */
export function LikeButton({
  eventId,
  title,
  variant = "floating",
  onChange,
}: {
  eventId: string;
  title: string;
  variant?: "floating" | "inline";
  onChange?: (saved: boolean) => void;
}) {
  const [saved, setSaved] = useState(false);
  const [burst, setBurst] = useState(0);

  useEffect(() => setSaved(readSaved().includes(eventId)), [eventId]);

  function toggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const list = readSaved().filter((id) => id !== eventId);
    const next = !saved;
    if (next) list.push(eventId);
    localStorage.setItem(KEY, JSON.stringify(list));
    setSaved(next);
    if (next) setBurst((b) => b + 1);
    onChange?.(next);
  }

  const base =
    variant === "floating"
      ? "size-11 bg-white/85 text-ink shadow-lg shadow-black/10 backdrop-blur hover:bg-white"
      : "h-12 gap-2 border border-line bg-surface px-5 font-semibold text-ink hover:border-ink/30";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
      className={`btn relative !min-h-0 !p-0 ${variant === "inline" ? "!px-5" : ""} ${base}`}
    >
      <span className="relative grid place-items-center">
        <Heart
          key={saved ? "on" : "off"}
          filled={saved}
          width={20}
          height={20}
          className={saved ? "boing text-hot" : ""}
        />
        {burst > 0 && saved && (
          <span key={burst} aria-hidden>
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                className="burst-dot"
                style={{ ["--a" as string]: `${i * 45}deg`, background: i % 2 ? "var(--hot)" : "var(--brand)" }}
              />
            ))}
          </span>
        )}
      </span>
      {variant === "inline" && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
