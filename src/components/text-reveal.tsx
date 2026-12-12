/**
 * Words rise in one after another. Wrap a word in `highlight` to give it the
 * shimmer gradient. Screen readers get the plain sentence.
 */
export function TextReveal({ text, highlight = [], className = "" }: { text: string; highlight?: string[]; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span className="reveal-word" style={{ ["--i" as string]: i }}>
            {highlight.includes(w) ? <span className="shimmer-text">{w}</span> : w}
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
