import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CHAPTERS, LETTER, PROMISES } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function Story({ onDone }: { onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const chapter = CHAPTERS[index];
  const last = index === CHAPTERS.length - 1;

  return (
    <section className="mx-auto w-full max-w-xl px-4 pt-8 pb-28">
      <p className="text-center font-serif text-sm tracking-[0.22em] text-muted uppercase">
        Our story
      </p>
      <p className="mt-2 text-center font-serif text-base text-rose">
        Chapter {index + 1} of {CHAPTERS.length}
      </p>
      <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
        {CHAPTERS.map((item, dot) => (
          <span
            key={item.title}
            className={dot === index ? "h-1.5 w-6 rounded-full bg-rose" : "h-1.5 w-1.5 rounded-full bg-blush"}
          />
        ))}
      </div>

      <article
        key={chapter.title}
        className="page-in mt-6 rounded-3xl border border-blush bg-paper/85 px-5 py-7 shadow-xl sm:px-8"
      >
        <p className="font-serif text-sm tracking-[0.18em] text-rose uppercase">{chapter.kicker}</p>
        <h2 className="mt-2 font-display text-5xl leading-none text-ink text-balance">{chapter.title}</h2>
        <div className="mt-5 space-y-4 text-xl leading-relaxed text-pretty">
          {chapter.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {chapter.letter ? (
          <div className="mt-6 rounded-2xl border border-dashed border-rose/40 bg-cream/80 px-4 py-5">
            <p className="font-display text-2xl leading-snug whitespace-pre-wrap text-ink">{LETTER}</p>
          </div>
        ) : null}

        {index === CHAPTERS.length - 1 ? (
          <ul className="mt-6 space-y-3">
            {PROMISES.map((promise) => (
              <li key={promise} className="rounded-2xl bg-blush/50 px-4 py-3 text-lg leading-snug">
                {promise}
              </li>
            ))}
          </ul>
        ) : null}
      </article>

      <div className="mt-6 flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={() => setIndex((value) => value - 1)} disabled={index === 0}>
          <ChevronLeft size={18} aria-hidden="true" />
          Back
        </Button>
        {last ? (
          <Button onClick={onDone}>
            Open the album
            <ChevronRight size={18} aria-hidden="true" />
          </Button>
        ) : (
          <Button onClick={() => setIndex((value) => value + 1)}>
            Next Chapter
            <ChevronRight size={18} aria-hidden="true" />
          </Button>
        )}
      </div>
    </section>
  );
}
