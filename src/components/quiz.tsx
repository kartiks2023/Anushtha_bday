import { useRef, useState } from "react";
import { COMPLIMENTS, QUESTIONS, WARM_NOTES } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

function pickLine(pool: string[], last: { current: number }) {
  let index = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && index === last.current) index = (index + 1) % pool.length;
  last.current = index;
  return pool[index] ?? pool[0] ?? "";
}

export function Quiz({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const lastWarm = useRef(-1);
  const lastSoft = useRef(-1);
  const done = step >= QUESTIONS.length;
  const question = QUESTIONS[step];
  const progress = done ? 100 : (step / QUESTIONS.length) * 100;

  function choose(index: number) {
    if (!question || picked !== null) return;
    const correct = question.accept === "both" || question.accept === index;
    if (correct) {
      setNote(pickLine(WARM_NOTES, lastWarm));
    } else if (question.gentle) {
      setNote(question.gentle);
    } else {
      setNote(pickLine(COMPLIMENTS, lastSoft));
    }
    setPicked(index);
  }

  function next() {
    setPicked(null);
    setNote(null);
    setStep((value) => value + 1);
  }

  if (done) {
    return (
      <section className="mx-auto flex min-h-[70dvh] w-full max-w-xl flex-col items-center justify-center px-4 pt-10 pb-28 text-center">
        <div className="stage-in rounded-3xl border border-blush bg-paper/85 px-6 py-10 shadow-xl">
          <h2 className="font-display text-5xl leading-none text-ink text-balance">
            Yayyy Roseyy! You completed our little friendship quiz! 🌹
          </h2>
          <p className="mt-6 text-2xl leading-snug text-pretty">
            20 questions toh bas ek bahana tha... tumhe yaad dilane ka ki humari friendship kitni special hai.
          </p>
          <Button className="mt-8" onClick={onDone}>
            Continue to Your Surprise 💗
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-xl px-4 pt-8 pb-28">
      <p className="text-center font-serif text-sm tracking-[0.22em] text-muted uppercase">The special quiz</p>
      <h2 className="mt-2 text-center font-display text-5xl text-ink">For Roseyy</h2>
      <p className="mt-4 text-center font-serif text-lg tabular-nums text-rose">
        Question {step + 1} of {QUESTIONS.length}
      </p>
      <div className="mx-auto mt-3 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-blush" aria-hidden="true">
        <div className="h-full rounded-full bg-rose transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-6 rounded-3xl border border-blush bg-paper/85 px-5 py-7 shadow-xl">
        <h3 className="font-serif text-2xl leading-snug text-balance sm:text-3xl">{question.prompt}</h3>
        <div className="mt-6 grid gap-3">
          {question.options.map((option, index) => {
            const selected = picked === index;
            return (
              <button
                key={option}
                type="button"
                disabled={picked !== null}
                onClick={() => choose(index)}
                className={cn(
                  "min-h-14 rounded-2xl border px-4 py-3 text-left font-serif text-xl leading-snug transition",
                  selected ? "border-rose bg-blush text-ink" : "border-blush bg-cream/70 hover:border-rose/50",
                  picked !== null && !selected && "opacity-60",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
        <p className="mt-5 min-h-16 font-display text-2xl leading-snug text-rose" aria-live="polite">
          {note}
        </p>
        {picked !== null ? (
          <Button onClick={next}>{step === QUESTIONS.length - 1 ? "See the last note" : "Next question"}</Button>
        ) : null}
      </div>
    </section>
  );
}
