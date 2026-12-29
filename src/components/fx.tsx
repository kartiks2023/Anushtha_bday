import { Flower2, Heart, Sparkle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const PETALS = [
  { left: "6%", delay: "-2s", duration: "16s", size: 16, kind: "flower" },
  { left: "18%", delay: "-8s", duration: "19s", size: 14, kind: "heart" },
  { left: "31%", delay: "-5s", duration: "15s", size: 12, kind: "spark" },
  { left: "44%", delay: "-11s", duration: "21s", size: 18, kind: "flower" },
  { left: "57%", delay: "-3s", duration: "17s", size: 13, kind: "heart" },
  { left: "70%", delay: "-9s", duration: "18s", size: 15, kind: "flower" },
  { left: "82%", delay: "-6s", duration: "20s", size: 12, kind: "spark" },
  { left: "91%", delay: "-13s", duration: "16s", size: 16, kind: "heart" },
] as const;

type Spark = { id: number; x: number; y: number };

export function Atmosphere() {
  const ring = useRef<HTMLDivElement>(null);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let x = 0;
    let y = 0;
    let raf = 0;
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (ring.current) {
          ring.current.style.opacity = "1";
          ring.current.style.transform = `translate(${x}px, ${y}px)`;
        }
      });
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea, [role='dialog']")) return;
      const id = ++idRef.current;
      setSparks((current) => [...current.slice(-7), { id, x: event.clientX, y: event.clientY }]);
      window.setTimeout(() => {
        setSparks((current) => current.filter((spark) => spark.id !== id));
      }, 800);
    };
    window.addEventListener("pointerdown", onPointer);
    return () => window.removeEventListener("pointerdown", onPointer);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
        {PETALS.map((petal) => (
          <span
            key={petal.left}
            className="drift absolute top-0 text-rose/70"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          >
            {petal.kind === "flower" ? (
              <Flower2 size={petal.size} />
            ) : petal.kind === "heart" ? (
              <Heart size={petal.size} fill="currentColor" />
            ) : (
              <Sparkle size={petal.size} />
            )}
          </span>
        ))}
        {sparks.map((spark) => (
          <span
            key={spark.id}
            className="heart-pop absolute text-rose"
            style={{ left: spark.x, top: spark.y }}
          >
            <Heart size={18} fill="currentColor" />
          </span>
        ))}
      </div>
      <div
        ref={ring}
        className="pointer-events-none fixed top-0 left-0 z-40 hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose/50 opacity-0 mix-blend-multiply md:block"
        aria-hidden="true"
      />
    </>
  );
}
