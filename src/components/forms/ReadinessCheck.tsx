"use client";

import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { track } from "@/lib/analytics";
import { assess, questions, summary, type Answers, type ChecklistKey, type QuestionId, type Status } from "@/lib/readiness";

export type ReadinessCopy = {
  progress: string;
  back: string;
  restart: string;
  questions: Record<QuestionId, { q: string; options: Record<string, string> }>;
  result: {
    title: string;
    status: Record<Status, string>;
    explain: Record<Status, string>;
    deadlineTitle: string;
    deadline: string;
    earlier: string;
    checklistTitle: string;
    checklist: Record<ChecklistKey, string>;
    guideLink: string;
    planTitle: string;
    /** Plan line for each tier id, already filled in. */
    plans: Record<string, string>;
    planLink: string;
    formTitle: string;
    formIntro: string;
  };
  disclaimer: string;
};

const stampTone: Record<Status, string> = {
  ready: "border-ok text-ok",
  someWork: "border-warn text-warn",
  startNow: "border-accent text-accent",
};

/**
 * Six questions, one per screen, then a result: status, deadline, a personal
 * checklist and the suggested plan. Contact details are optional (`form`).
 */
export function ReadinessCheck({ copy, form }: { copy: ReadinessCopy; form: ReactNode }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const total = questions.length;
  const done = step >= total;

  // Move focus to the new question or result so keyboard and screen reader users follow along.
  useEffect(() => {
    heading.current?.focus();
  }, [step]);

  const answer = (id: QuestionId, value: string) => {
    if (step === 0 && !answers.vat) track("readiness_start");
    const next = { ...answers, [id]: value };
    setAnswers(next);
    if (step === total - 1) {
      const r = assess(next);
      try {
        sessionStorage.setItem("readiness-answers", summary(next, r.status));
      } catch {}
      track("readiness_complete", { result: r.status });
    }
    setStep(step + 1);
  };

  if (done) {
    const r = assess(answers);
    return (
      <div>
        <div className="flex flex-wrap items-center gap-5">
          <h2 ref={heading} tabIndex={-1} className="text-[1.6rem] font-bold outline-none sm:text-[2rem]">
            {copy.result.title}
          </h2>
          <span className={`-rotate-3 rounded-md border-[3px] px-3 py-1 text-xl font-extrabold ${stampTone[r.status]}`}>{copy.result.status[r.status]}</span>
        </div>
        <p className="mt-3 text-lg text-ink-soft">{copy.result.explain[r.status]}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-semibold text-ink-muted">{copy.result.deadlineTitle}</h3>
            <p className="mt-1 text-xl font-bold">{r.earlierDates ? copy.result.earlier : copy.result.deadline}</p>

            <h3 className="mt-8 font-semibold text-ink-muted">{copy.result.checklistTitle}</h3>
            <ol className="mt-2 border-t-2 border-ink">
              {r.items.map((k) => (
                <li key={k} className="flex gap-3 border-b border-rule-strong py-3 text-lg">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-sm border-2 border-ink" aria-hidden="true" />
                  <span>{copy.result.checklist[k]}</span>
                </li>
              ))}
            </ol>
            <Link href="/e-invoicing" className="mt-4 inline-flex min-h-11 items-center font-semibold underline decoration-accent decoration-2 underline-offset-4">
              {copy.result.guideLink}
            </Link>

            <div className="mt-6 border-2 border-ink bg-card p-5">
              <h3 className="font-semibold text-ink-muted">{copy.result.planTitle}</h3>
              <p className="mt-1 text-lg font-bold">{copy.result.plans[r.tierId]}</p>
              <Link href="/pricing" className="mt-2 inline-flex min-h-11 items-center font-semibold underline decoration-accent decoration-2 underline-offset-4">
                {copy.result.planLink}
              </Link>
            </div>
          </div>

          <div className="bg-card p-5 shadow-[0_1px_0_var(--rule-strong),0_18px_36px_-24px_rgb(22_32_44/0.5)] sm:p-7">
            <h3 className="text-2xl font-bold">{copy.result.formTitle}</h3>
            <p className="mt-2 mb-6 text-ink-soft">{copy.result.formIntro}</p>
            {form}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setStep(0);
            }}
            className="min-h-11 font-semibold underline underline-offset-4"
          >
            {copy.restart}
          </button>
          <p className="text-sm text-ink-muted">{copy.disclaimer}</p>
        </div>
      </div>
    );
  }

  const q = questions[step];
  const text = copy.questions[q.id];
  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between gap-4">
        <p className="font-semibold text-ink-muted tabular-nums">{copy.progress.replace("{n}", String(step + 1)).replace("{total}", String(total))}</p>
        {step > 0 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="inline-flex min-h-11 items-center gap-1 font-semibold underline-offset-4 hover:underline">
            <ChevronLeft className="size-5 rtl:hidden" aria-hidden="true" />
            <ChevronRight className="size-5 ltr:hidden" aria-hidden="true" />
            {copy.back}
          </button>
        ) : null}
      </div>
      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {questions.map((x, i) => (
          <span key={x.id} className={`h-2 flex-1 rounded-full ${i < step ? "bg-ink" : i === step ? "bg-accent" : "bg-ink/15"}`} />
        ))}
      </div>
      <h2 ref={heading} tabIndex={-1} className="mt-8 text-[1.6rem] leading-snug font-bold outline-none sm:text-[2rem]">
        {text.q}
      </h2>
      <div role="group" aria-label={text.q} className="mt-6 grid gap-3">
        {q.options.map((o) => {
          const on = answers[q.id] === o;
          return (
            <button
              key={o}
              type="button"
              onClick={() => answer(q.id, o)}
              aria-pressed={on}
              className={`flex min-h-16 items-center justify-between gap-4 rounded-md border-2 px-5 text-start text-lg font-semibold transition-colors ${
                on ? "border-ink bg-ink text-paper" : "border-ink/30 bg-card text-ink hover:border-ink"
              }`}
            >
              {text.options[o]}
              {on ? <Check className="size-5 shrink-0" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
