"use client";

import { useEffect, useId, useRef, useState, type ComponentProps } from "react";
import { AlertCircle, Eye, EyeOff } from "@/components/icons";
import { prefersReducedMotion } from "./motion/reduced-motion";

export function Field({
  label,
  hint,
  className = "",
  ...props
}: { label: string; hint?: string } & ComponentProps<"input">) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input id={id} {...props} className="input" />
      {hint && <p className="mt-1.5 text-sm text-muted">{hint}</p>}
    </div>
  );
}

export function TextArea({ label, ...props }: { label: string } & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <textarea id={id} {...props} className="input resize-y" />
    </div>
  );
}

function strength(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) || /[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}
const STRENGTH = ["Too short", "Okay", "Good", "Strong", "Very strong"];
const STRENGTH_COLOR = ["var(--danger)", "#f59e0b", "#84cc16", "var(--success)", "var(--success)"];

/** Password input with a show/hide icon swap and a live requirement check. */
export function PasswordField({
  label,
  showRequirements = false,
  minLength = 8,
  ...props
}: { label: string; showRequirements?: boolean } & ComponentProps<"input">) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState("");
  const longEnough = value.length >= Number(minLength);
  const s = strength(value);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          {...props}
          minLength={minLength}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="input !pr-14"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="icon-swap absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 place-items-center rounded-xl text-muted hover:bg-ink/5 hover:text-ink"
        >
          <Eye className="absolute" data-hidden={visible} />
          <EyeOff className="absolute" data-hidden={!visible} />
        </button>
      </div>
      {showRequirements && (
        <div className="mt-3 space-y-2.5">
          <div className="flex items-center gap-3">
            <div className="flex flex-1 gap-1" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="h-1.5 flex-1 rounded-full bg-line transition-colors duration-300"
                  style={value && i < Math.max(1, s) ? { background: STRENGTH_COLOR[s] } : undefined}
                />
              ))}
            </div>
            <span className="w-24 text-right text-xs font-semibold text-muted" aria-live="polite">
              {value ? STRENGTH[s] : " "}
            </span>
          </div>
          <Check checked={longEnough} label={`At least ${minLength} characters`} />
        </div>
      )}
    </div>
  );
}

/** Animated checkbox tick used for requirement lists. */
export function Check({ checked, label }: { checked: boolean; label: string }) {
  return (
    <p className={`flex items-center gap-2 text-sm transition-colors ${checked ? "text-ink" : "text-muted"}`}>
      <span
        className={`grid size-5 place-items-center rounded-md border-2 transition-all duration-200 ${
          checked ? "boing border-success bg-success" : "border-line"
        }`}
      >
        {checked && (
          <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden>
            <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="white" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" className="draw" />
          </svg>
        )}
      </span>
      {label}
      <span className="sr-only">{checked ? "(done)" : "(not yet)"}</span>
    </p>
  );
}

/** Submit button whose label swaps to a spinner state while the form is sending. */
export function SubmitButton({
  pending,
  pendingLabel = "Just a sec…",
  children,
}: {
  pending: boolean;
  pendingLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="submit" disabled={pending} className="btn btn-primary w-full !min-h-14 overflow-hidden text-base">
      {pending ? (
        <span key="pending" className="swap-in">
          <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />
          {pendingLabel}
        </span>
      ) : (
        <span key="idle" className="swap-in">
          {children}
        </span>
      )}
    </button>
  );
}

/**
 * Form-level error. Shakes every time a new server response comes back with
 * an error, even if the message text is the same as last time.
 */
export function FormError({ state }: { state?: { error?: string } }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (!state?.error || !ref.current || prefersReducedMotion()) return;
    ref.current.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-8px)" },
        { transform: "translateX(7px)" },
        { transform: "translateX(-5px)" },
        { transform: "translateX(3px)" },
        { transform: "translateX(0)" },
      ],
      { duration: 420, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
    );
  }, [state]);
  if (!state?.error) return null;
  return (
    <p
      ref={ref}
      role="alert"
      className="flex items-center gap-2.5 rounded-2xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger"
    >
      <AlertCircle className="shrink-0" />
      {state.error}
    </p>
  );
}
