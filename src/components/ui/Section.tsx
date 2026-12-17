import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6";

type Tone = "paper" | "deep" | "ink" | "card";
const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  deep: "bg-paper-deep text-ink",
  ink: "bg-ink text-paper",
  card: "bg-card text-ink",
};

export function Section({
  children,
  tone = "paper",
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-14 md:py-20 ${className}`}>
      <div className={container}>{children}</div>
    </section>
  );
}

/** Section title and an optional one-line intro. Left-aligned, never all caps. */
export function SectionHeading({
  id,
  title,
  intro,
  className = "",
}: {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-8 max-w-2xl md:mb-10 ${className}`}>
      <h2 id={id} className="text-[1.9rem] font-bold sm:text-[2.4rem]">
        {title}
      </h2>
      {intro ? <p className="mt-3 text-lg text-current/75">{intro}</p> : null}
    </div>
  );
}
