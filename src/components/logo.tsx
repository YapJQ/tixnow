import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group flex min-h-11 items-center gap-2" aria-label="TixNow home">
      <span className="grid size-9 place-items-center rounded-xl bg-ink text-paper transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-rotate-12 group-active:scale-90">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Z"
            fill="var(--lime)"
          />
          <path d="M13 6v12" stroke="#15121f" strokeWidth="2" strokeDasharray="2 2" />
        </svg>
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight">TixNow</span>
    </Link>
  );
}
