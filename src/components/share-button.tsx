"use client";

import { useState } from "react";
import { Check, Link2 } from "@/components/icons";
import { useToast } from "./motion/toaster";

/** Copies the event link. The link icon swaps to a check for a moment. */
export function ShareButton() {
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast({ title: "Link copied", body: "Send it to whoever's coming with you." });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast({ title: "Couldn't copy the link", body: "Copy it from the address bar instead.", tone: "error" });
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="btn !min-h-12 gap-2 border border-line bg-surface !px-5 text-ink hover:border-ink/30"
    >
      <span className="icon-swap relative grid size-5 place-items-center">
        <Link2 width={20} height={20} className="absolute" data-hidden={copied} />
        <Check width={20} height={20} strokeWidth={2.6} className="absolute text-success" data-hidden={!copied} />
      </span>
      <span key={copied ? "c" : "s"} className="swap-in">
        {copied ? "Copied" : "Share"}
      </span>
    </button>
  );
}
