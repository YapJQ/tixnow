import type { CSSProperties } from "react";

// Each event gets its own poster colours, picked from its id so they stay
// stable between visits without storing anything.
const palettes = [
  ["#ff5a36", "#ffb703", "#3a0ca3"], // sunset
  ["#7c5cff", "#ff4fd8", "#120a2e"], // neon
  ["#00c2a8", "#d8ff3c", "#06302b"], // lagoon
  ["#ff4f7b", "#ffd166", "#2b0f2f"], // candy
  ["#4cc9f0", "#7c5cff", "#0b1440"], // midnight
  ["#ff7a00", "#ff2e63", "#1f0a14"], // ember
  ["#b8f35d", "#28c76f", "#0e2716"], // park
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function posterStyle(id: string): CSSProperties {
  const h = hash(id);
  const [c1, c2, c3] = palettes[h % palettes.length];
  return {
    "--c1": c1,
    "--c2": c2,
    "--c3": c3,
    "--x1": `${10 + (h % 50)}%`,
    "--y1": `${(h >> 3) % 40}%`,
    "--x2": `${50 + ((h >> 6) % 50)}%`,
    "--y2": `${60 + ((h >> 9) % 40)}%`,
  } as CSSProperties;
}
