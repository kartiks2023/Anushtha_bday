import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  spin: number;
  color: string;
  life: number;
  shape: "rect" | "diamond" | "circle";
};

const COLORS = ["#b85a6c", "#f3d4db", "#ddd3ef", "#fffaf6", "#e7c27a", "#8d6d86"];

function burst(width: number, height: number): Particle[] {
  const particles: Particle[] = [];
  const origins = [
    { x: width * 0.08, y: height * 0.72 },
    { x: width * 0.92, y: height * 0.7 },
    { x: width * 0.5, y: height * 0.15 },
    { x: width * 0.2, y: height * 0.2 },
    { x: width * 0.8, y: height * 0.22 },
  ];
  for (const origin of origins) {
    for (let i = 0; i < 28; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 6;
      particles.push({
        x: origin.x,
        y: origin.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        w: 6 + Math.random() * 8,
        h: 8 + Math.random() * 12,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.2,
        color: COLORS[i % COLORS.length] ?? COLORS[0],
        life: 1,
        shape: i % 3 === 0 ? "diamond" : i % 3 === 1 ? "circle" : "rect",
      });
    }
  }
  return particles;
}

export function Finale({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"veil" | "bloom">("veil");
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = reduce ? 200 : 1600;
    const buttonAt = reduce ? 400 : 2800;
    const bloomTimer = window.setTimeout(() => setPhase("bloom"), wait);
    const buttonTimer = window.setTimeout(() => setShowButton(true), buttonAt);
    return () => {
      window.clearTimeout(bloomTimer);
      window.clearTimeout(buttonTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "bloom") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;
    let raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    function resize() {
      if (!canvas) return;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    }
    resize();
    window.addEventListener("resize", resize);
    let particles = reduce ? [] : burst(window.innerWidth, window.innerHeight);

    const tick = () => {
      if (!alive || !canvas || !context) return;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((particle) => particle.life > 0.02 && particle.y < window.innerHeight + 40);
      for (const particle of particles) {
        particle.vy += 0.06;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rot += particle.spin;
        particle.life *= 0.992;
        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.rot);
        context.globalAlpha = Math.max(0, particle.life);
        context.fillStyle = particle.color;
        if (particle.shape === "circle") {
          context.beginPath();
          context.arc(0, 0, particle.w / 2, 0, Math.PI * 2);
          context.fill();
        } else if (particle.shape === "diamond") {
          context.beginPath();
          context.moveTo(0, -particle.h / 2);
          context.lineTo(particle.w / 2, 0);
          context.lineTo(0, particle.h / 2);
          context.lineTo(-particle.w / 2, 0);
          context.closePath();
          context.fill();
        } else {
          context.fillRect(-particle.w / 2, -particle.h / 2, particle.w, particle.h);
        }
        context.restore();
      }
      if (particles.length > 0) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [phase]);

  const revealed = phase === "bloom";

  return (
    <section className="relative min-h-dvh overflow-hidden">
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${revealed ? "opacity-100" : "opacity-25"}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-cream" />
        <div className="absolute -top-16 -left-10 h-72 w-72 rounded-full bg-blush" />
        <div className="absolute top-10 right-0 h-80 w-80 rounded-full bg-lavender" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-blush/80" />
      </div>
      <div
        className={`absolute inset-0 bg-ink/60 transition-opacity duration-1000 ${revealed ? "opacity-0" : "opacity-100"}`}
      />
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-20" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-5 py-16 pb-28 text-center">
        {!revealed ? (
          <p className="font-display text-4xl text-paper">Hold on, Roseyy...</p>
        ) : (
          <div className="rise-in">
            <img
              src="/photos/01-img-170021.jpg"
              alt="Anushtha smiling in a yellow floral outfit."
              width={1920}
              height={1080}
              className="mx-auto mb-6 h-auto w-full max-w-md rounded-2xl border-4 border-paper shadow-2xl"
            />
            <h2 className="font-display text-5xl leading-none text-ink text-balance sm:text-7xl">
              HAPPY BIRTHDAY MERII ROSEYY! 🌹🎂
            </h2>
            <p className="mx-auto mt-5 max-w-xl font-serif text-2xl leading-snug text-pretty sm:text-3xl">
              Keep Smiling, Keep Shining & Keep Being The Amazing Person You Are!
            </p>
            <p className="mx-auto mt-4 max-w-lg text-xl leading-snug text-pretty whitespace-pre-wrap">
              {"With lots of memories, unlimited bakchodi and best wishes...\nFrom Your Snowyy ❄️"}
            </p>
            {showButton ? (
              <Button className="mt-8" onClick={onDone}>
                One last thing
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}

export function Ending({ onReplay }: { onReplay: () => void }) {
  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-5 pt-10 pb-28 text-center">
      <div className="stage-in rounded-3xl border border-blush bg-paper/85 px-6 py-10 shadow-xl">
        <h2 className="font-display text-5xl leading-none text-ink text-balance">One last thing, Roseyy...</h2>
        <p className="mt-6 text-2xl leading-snug text-pretty">
          Thank you for being a beautiful part of my journey. Here's to more memories, more laughter and
          countless moments ahead.
        </p>
        <Button className="mt-8" onClick={onReplay}>
          Replay Our Little Story ❤️
        </Button>
      </div>
    </section>
  );
}
