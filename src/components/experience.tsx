import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Atmosphere } from "@/components/fx";
import { Story } from "@/components/story";
import { Gallery } from "@/components/gallery";
import { Quiz } from "@/components/quiz";
import { Letter } from "@/components/letter";
import { Ending, Finale } from "@/components/finale";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type Stage = "welcome" | "story" | "gallery" | "quiz" | "letter" | "finale" | "ending";

const NAV: { id: Exclude<Stage, "welcome" | "ending">; label: string }[] = [
  { id: "story", label: "Story" },
  { id: "gallery", label: "Album" },
  { id: "quiz", label: "Quiz" },
  { id: "letter", label: "Letter" },
  { id: "finale", label: "Surprise" },
];

const ORDER: Stage[] = ["welcome", "story", "gallery", "quiz", "letter", "finale", "ending"];

export function Experience() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const volumeRef = useRef(0.4);
  const fadeToken = useRef(0);
  const [stage, setStage] = useState<Stage>("welcome");
  const [reached, setReached] = useState(0);
  const [run, setRun] = useState(0);
  const [finaleKey, setFinaleKey] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [volume, setVolume] = useState(40);

  function fade(to: number, ms: number, done?: () => void) {
    const audio = audioRef.current;
    if (!audio) return;
    const token = ++fadeToken.current;
    const from = audio.volume;
    const start = performance.now();
    const step = (now: number) => {
      if (fadeToken.current !== token) return;
      const progress = Math.min(1, (now - start) / ms);
      audio.volume = from + (to - from) * progress;
      if (progress < 1) requestAnimationFrame(step);
      else done?.();
    };
    requestAnimationFrame(step);
  }

  async function startMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) {
        audio.volume = 0;
        await audio.play();
      }
      setMusicOn(true);
      fade(volumeRef.current, 1100);
    } catch {
      setMusicOn(false);
    }
  }

  function stopMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    setMusicOn(false);
    fade(0, 450, () => {
      audio.pause();
    });
  }

  function go(next: Stage) {
    const index = ORDER.indexOf(next);
    setReached((current) => Math.max(current, index));
    if (next === "finale") setFinaleKey((value) => value + 1);
    setStage(next);
  }

  function openSurprise() {
    void startMusic();
    go("story");
  }

  function replay() {
    setRun((value) => value + 1);
    setReached(0);
    setStage("welcome");
  }

  const showNav = stage !== "welcome" && stage !== "finale" && stage !== "ending";
  const navHighlight = stage === "ending" ? "finale" : stage;

  return (
    <main className="min-h-dvh">
      <audio ref={audioRef} src="/music/soft-piano.wav" loop preload="none" />
      <Atmosphere />

      {showNav ? (
        <nav className="sticky top-0 z-20 border-b border-blush/80 bg-paper/80 backdrop-blur-md" aria-label="Surprise sections">
          <ul className="mx-auto flex max-w-3xl gap-1 overflow-x-auto px-3 py-2">
            {NAV.map((item) => {
              const index = ORDER.indexOf(item.id);
              const locked = index > reached;
              const current = navHighlight === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => go(item.id)}
                    className={cn(
                      "min-h-11 rounded-full px-3 font-serif text-base",
                      current ? "bg-rose text-paper" : "text-ink hover:bg-blush",
                      locked && "opacity-40",
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}

      {stage === "welcome" ? (
        <section className="stage-in mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-5 pb-28 text-center">
          <div className="w-full rounded-3xl border border-blush bg-paper/80 px-6 py-10 shadow-xl backdrop-blur-md">
            <p className="font-serif text-sm tracking-[0.24em] text-rose uppercase">For Anushtha</p>
            <h1 className="mt-4 font-display text-6xl leading-none text-ink text-balance sm:text-7xl">
              Heyyy Merii Roseyy! 🌹
            </h1>
            <p className="mt-6 text-2xl leading-snug text-pretty">
              Someone has created a little world of memories, smiles, silly fights and endless appreciation...
              just for you.
            </p>
            <Button className="mt-8 px-7 text-xl" onClick={openSurprise}>
              Open Your Little Surprise ✨
            </Button>
            <p className="mt-6 font-display text-2xl text-muted">From your Snowyy</p>
          </div>
        </section>
      ) : null}

      {stage === "story" ? <Story key={run} onDone={() => go("gallery")} /> : null}
      {stage === "gallery" ? <Gallery key={run} onDone={() => go("quiz")} /> : null}
      {stage === "quiz" ? <Quiz key={run} onDone={() => go("letter")} /> : null}
      {stage === "letter" ? <Letter key={run} onDone={() => go("finale")} /> : null}
      {stage === "finale" ? <Finale key={finaleKey} onDone={() => go("ending")} /> : null}
      {stage === "ending" ? <Ending onReplay={replay} /> : null}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-blush bg-paper/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-2">
          <button
            type="button"
            aria-pressed={musicOn}
            onClick={() => (musicOn ? stopMusic() : void startMusic())}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blush px-3 font-serif text-base text-ink"
          >
            {musicOn ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
            {musicOn ? "Piano on" : "Piano off"}
          </button>
          <label className="flex min-w-0 flex-1 items-center gap-3">
            <span className="hidden font-serif text-base text-muted sm:inline">Volume</span>
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              aria-label="Piano volume"
              className="w-full"
              onChange={(event) => {
                const next = Number(event.target.value);
                setVolume(next);
                volumeRef.current = next / 100;
                const audio = audioRef.current;
                if (audio && musicOn) {
                  fadeToken.current += 1;
                  audio.volume = volumeRef.current;
                }
              }}
            />
          </label>
        </div>
      </div>
    </main>
  );
}
