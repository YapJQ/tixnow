"use client";

/**
 * Number pop-in: each character re-mounts (and pops) when it changes, so
 * only the digits that actually changed move.
 */
export function AnimatedNumber({ value, className = "" }: { value: string | number; className?: string }) {
  const chars = String(value).split("");
  return (
    <span className={`inline-flex overflow-hidden tabular-nums ${className}`} aria-label={String(value)}>
      {chars.map((c, i) => (
        <span
          key={`${chars.length - i}-${c}`}
          aria-hidden
          className="pop-in"
          style={{ animationDelay: `${(chars.length - 1 - i) * 25}ms` }}
        >
          {c}
        </span>
      ))}
    </span>
  );
}
