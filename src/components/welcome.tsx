"use client";

import { useEffect } from "react";
import { fireConfetti } from "./motion/confetti";
import { useToast } from "./motion/toaster";

/** After signup we land on /?welcome=1: celebrate once, then tidy the URL. */
export function Welcome({ name }: { name?: string }) {
  const toast = useToast();
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("welcome") !== "1") return;
    url.searchParams.delete("welcome");
    window.history.replaceState(null, "", url.pathname + url.search);
    fireConfetti();
    toast({ title: `You're in${name ? `, ${name.split(" ")[0]}` : ""}!`, body: "Your account is ready. Go find a night out." });
  }, [name, toast]);
  return null;
}
