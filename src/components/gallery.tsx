import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ALBUMS, ALL_PHOTOS, type MemoryPhoto } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

const TILT = {
  left: "sm:-rotate-1",
  right: "sm:rotate-1",
  none: "",
} as const;

function Frame({
  photo,
  onOpen,
}: {
  photo: MemoryPhoto;
  onOpen: (photo: MemoryPhoto) => void;
}) {
  return (
    <figure className={cn("min-w-0", TILT[photo.tilt])}>
      <button
        type="button"
        onClick={() => onOpen(photo)}
        className="frame-lift w-full rounded-2xl border border-blush bg-paper p-3 text-left shadow-lg sm:p-4"
      >
        {photo.frame === "tape" ? (
          <span className="mx-auto mb-3 block h-4 w-16 -rotate-2 rounded-sm bg-lavender/80" aria-hidden="true" />
        ) : null}
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-lg bg-cream"
        />
        <figcaption
          className={cn(
            "px-1 text-center font-display text-2xl leading-tight text-rose",
            photo.frame === "polaroid" ? "pt-4 pb-2" : "pt-3",
          )}
        >
          {photo.caption}
        </figcaption>
      </button>
    </figure>
  );
}

export function Gallery({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState<MemoryPhoto | null>(null);
  const index = open ? ALL_PHOTOS.findIndex((photo) => photo.src === open.src) : -1;

  function step(dir: -1 | 1) {
    if (index < 0) return;
    const next = (index + dir + ALL_PHOTOS.length) % ALL_PHOTOS.length;
    setOpen(ALL_PHOTOS[next] ?? null);
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-8 pb-28">
      <p className="text-center font-serif text-sm tracking-[0.22em] text-muted uppercase">The scrapbook</p>
      <h2 className="mt-2 text-center font-display text-5xl leading-none text-ink text-balance sm:text-6xl">
        Roseyy's Memories
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-xl text-pretty text-muted">
        Real photographs only. Nothing here was generated, replaced, or dressed up as someone else.
      </p>

      <div className="mt-10 space-y-14">
        {ALBUMS.map((album) => (
          <section key={album.id} aria-labelledby={`album-${album.id}`}>
            <h3 id={`album-${album.id}`} className="font-display text-4xl text-ink sm:text-5xl">
              {album.title}
            </h3>
            <p className="mt-2 max-w-2xl text-lg text-muted">{album.intro}</p>
            <div
              className={cn(
                "mt-6 grid gap-6",
                album.featured ? "grid-cols-1" : "sm:grid-cols-2",
              )}
            >
              {album.photos.map((photo) => (
                <div key={photo.src} className={album.featured ? "mx-auto w-full max-w-md" : undefined}>
                  <Frame photo={photo} onOpen={setOpen} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Button onClick={onDone}>
          I'm ready for the quiz
          <ChevronRight size={18} aria-hidden="true" />
        </Button>
      </div>

      <Dialog.Root open={open !== null} onOpenChange={(next) => !next && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/80" />
          <Dialog.Content className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-none">
            <Dialog.Title className="sr-only">{open?.caption ?? "Photograph"}</Dialog.Title>
            <Dialog.Description className="sr-only">
              Full photograph. Use the arrows to move through the album.
            </Dialog.Description>
            {open ? (
              <img
                src={open.src}
                alt={open.alt}
                className="max-h-[72dvh] w-auto max-w-full rounded-xl bg-paper object-contain shadow-2xl"
              />
            ) : null}
            <p className="max-w-lg text-center font-display text-3xl text-paper">{open?.caption}</p>
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => step(-1)} aria-label="Previous photograph">
                <ChevronLeft size={18} />
              </Button>
              <Dialog.Close asChild>
                <Button variant="primary" aria-label="Close photograph">
                  <X size={18} />
                  Close
                </Button>
              </Dialog.Close>
              <Button variant="ghost" onClick={() => step(1)} aria-label="Next photograph">
                <ChevronRight size={18} />
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
