import { useEffect, useState } from "react";
import { Heart, Pencil } from "lucide-react";
import { LETTER, LETTER_KEY } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function Letter({ onDone }: { onDone: () => void }) {
  const [text, setText] = useState(LETTER);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(LETTER);

  useEffect(() => {
    const saved = window.localStorage.getItem(LETTER_KEY);
    if (saved && saved.trim()) {
      setText(saved);
      setDraft(saved);
    }
  }, []);

  function save() {
    const next = draft.trim() ? draft : LETTER;
    setText(next);
    setDraft(next);
    window.localStorage.setItem(LETTER_KEY, next);
    setEditing(false);
  }

  function restore() {
    setText(LETTER);
    setDraft(LETTER);
    window.localStorage.removeItem(LETTER_KEY);
    setEditing(false);
  }

  return (
    <section className="mx-auto w-full max-w-xl px-4 pt-8 pb-28">
      <p className="text-center font-serif text-sm tracking-[0.22em] text-muted uppercase">A note to keep</p>
      <h2 className="mt-2 text-center font-display text-5xl leading-none text-ink text-balance">
        The Unsaid Appreciation
      </h2>
      <p className="mx-auto mt-4 max-w-md text-center text-lg text-pretty text-muted">
        You met these words once in the story. Here they are again, like a note you can keep — and, if you
        ever want, rewrite.
      </p>

      <article className="relative mt-6 rounded-3xl border border-blush bg-paper px-5 py-8 shadow-xl sm:px-8">
        <span className="absolute -top-5 left-8 flex h-10 w-10 items-center justify-center rounded-full bg-rose text-paper shadow-md">
          <Heart size={18} fill="currentColor" aria-hidden="true" />
        </span>
        {editing ? (
          <label className="mt-4 block">
            <span className="sr-only">Letter wording</span>
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={16}
              className="w-full resize-y rounded-2xl border border-blush bg-cream/60 p-4 font-display text-2xl leading-snug text-ink"
            />
          </label>
        ) : (
          <p className="font-display text-2xl leading-snug whitespace-pre-wrap text-ink sm:text-3xl">{text}</p>
        )}
      </article>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {editing ? (
          <>
            <Button onClick={save}>Save this wording</Button>
            <Button variant="ghost" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <Button variant="ghost" onClick={() => setEditing(true)}>
            <Pencil size={16} aria-hidden="true" />
            Edit wording
          </Button>
        )}
        <Button variant="quiet" onClick={restore}>
          Restore Snowyy's note
        </Button>
      </div>

      <div className="mt-8 flex justify-center">
        <Button onClick={onDone}>Now, the real surprise</Button>
      </div>
    </section>
  );
}
