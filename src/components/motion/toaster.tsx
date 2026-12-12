"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AlertCircle, Check, X } from "@/components/icons";

type Tone = "success" | "info" | "error";
type Toast = { id: number; title: string; body?: string; tone: Tone; leaving?: boolean };
type Ctx = (t: { title: string; body?: string; tone?: Tone }) => void;

const ToastContext = createContext<Ctx>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    setToasts((ts) => ts.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), 220);
  }, []);

  const push = useCallback<Ctx>(
    ({ title, body, tone = "success" }) => {
      const id = nextId.current++;
      // Keep at most three on screen (Miller's law: don't flood people).
      setToasts((ts) => [...ts.slice(-2), { id, title, body, tone }]);
      setTimeout(() => dismiss(id), 3800);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4 sm:bottom-6"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onClose={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  const iconBg = toast.tone === "error" ? "bg-danger" : toast.tone === "info" ? "bg-brand" : "bg-success";
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className={`pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-ink py-2.5 pr-2 pl-3 text-paper shadow-2xl shadow-black/25 outline-none ${
        toast.leaving ? "toast-out" : "toast-in"
      }`}
    >
      <span className={`boing grid size-8 shrink-0 place-items-center rounded-full ${iconBg} text-white`}>
        {toast.tone === "error" ? <AlertCircle width={18} height={18} /> : <Check width={18} height={18} strokeWidth={3} />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{toast.title}</p>
        {toast.body && <p className="truncate text-sm opacity-70">{toast.body}</p>}
      </div>
      <button
        onClick={onClose}
        aria-label="Dismiss"
        className="grid size-10 shrink-0 place-items-center rounded-full opacity-60 transition hover:bg-white/10 hover:opacity-100"
      >
        <X width={16} height={16} />
      </button>
    </div>
  );
}
