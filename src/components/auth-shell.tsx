import { Check } from "@/components/icons";

/** Split layout for sign up / log in: a poster panel beside the form. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-16">
      <div
        className="poster fade-up hidden flex-col justify-between rounded-[2rem] p-10 text-white lg:flex"
        style={{
          ["--c1" as string]: "#7c5cff",
          ["--c2" as string]: "#ff5a36",
          ["--c3" as string]: "#15121f",
          ["--x1" as string]: "20%",
          ["--y1" as string]: "10%",
          ["--x2" as string]: "90%",
          ["--y2" as string]: "90%",
        }}
      >
        <span className="self-start rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-widest uppercase backdrop-blur">
          Admit one
        </span>
        <div>
          <p className="font-display text-5xl leading-[0.95] font-extrabold tracking-tighter text-balance">
            Your next night out starts here.
          </p>
          <ul className="mt-8 space-y-3 text-lg text-white/90">
            {["Sign up in seconds, no email codes", "Tickets live on your phone", "One scan and you're in"].map((t, i) => (
              <li key={t} className="fade-up flex items-center gap-3" style={{ ["--i" as string]: 4 + i }}>
                <span className="grid size-7 place-items-center rounded-full bg-lime text-[#15121f]">
                  <Check width={16} height={16} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col justify-center">
        <h1 className="fade-up font-display text-4xl font-extrabold tracking-tighter">{title}</h1>
        <p className="fade-up mt-2 text-muted" style={{ ["--i" as string]: 1 }}>
          {subtitle}
        </p>
        <div className="fade-up mt-8" style={{ ["--i" as string]: 2 }}>
          {children}
        </div>
        <p className="fade-up mt-6 text-center text-muted" style={{ ["--i" as string]: 3 }}>
          {footer}
        </p>
      </div>
    </div>
  );
}
