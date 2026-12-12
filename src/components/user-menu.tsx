"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { logout } from "@/app/actions/auth";
import { LogOut, Plus } from "@/components/icons";

/** Avatar button that morphs open into an account menu. */
export function UserMenu({ name, email }: { name: string; email: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const initials = name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
        className="relative z-10 grid size-11 place-items-center rounded-full bg-gradient-to-br from-brand to-hot text-sm font-bold text-white transition-transform active:scale-90"
      >
        {initials}
      </button>
      <div
        role="menu"
        data-open={open}
        className="menu-panel absolute top-0 right-0 w-64 border border-line bg-surface p-2 pt-14 shadow-2xl shadow-black/15"
      >
        <div className="px-3 pb-3">
          <p className="truncate font-semibold">{name}</p>
          <p className="truncate text-sm text-muted">{email}</p>
        </div>
        <Link
          href="/events/new"
          role="menuitem"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium hover:bg-brand-soft"
        >
          <Plus width={18} height={18} /> Create an event
        </Link>
        <form action={logout}>
          <button
            role="menuitem"
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 font-medium text-danger hover:bg-danger/10"
          >
            <LogOut width={18} height={18} /> Log out
          </button>
        </form>
      </div>
    </div>
  );
}
