"use client";

import { useRef } from "react";
import { prefersReducedMotion } from "./reduced-motion";

/**
 * 3D tilt that follows the pointer, with a soft glare. Springs back flat
 * when the pointer leaves. Mouse/pen only, and off for reduced motion.
 */
export function TiltCard({
  children,
  className = "",
  max = 8,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function onMove(e: React.PointerEvent) {
    if (e.pointerType === "touch" || prefersReducedMotion()) return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
      el.style.setProperty("--ry", `${(px - 0.5) * max}deg`);
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
      el.dataset.active = "true";
    });
  }

  function onLeave() {
    cancelAnimationFrame(frame.current);
    const el = ref.current!;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.dataset.active = "false";
  }

  return (
    <div style={{ perspective: "900px", ...style }} className={className}>
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        data-active="false"
        className="group/tilt relative h-full transition-transform duration-500 ease-[var(--ease-spring)] will-change-transform data-[active=true]:duration-100 data-[active=true]:ease-out"
        style={{ transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))", transformStyle: "preserve-3d" }}
      >
        {children}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-data-[active=true]/tilt:opacity-100"
          style={{
            borderRadius: "inherit",
            background: "radial-gradient(400px circle at var(--gx, 50%) var(--gy, 50%), rgb(255 255 255 / 0.55), transparent 45%)",
          }}
        />
      </div>
    </div>
  );
}
