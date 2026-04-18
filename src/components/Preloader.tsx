import { useEffect, useState } from "react";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 600);
          setTimeout(onComplete, 1400);
          return 100;
        }
        return p + 1.5;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* particles — deterministic seeds for SSR safety */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => {
          const s = (k: number) => {
            const x = Math.sin((i + k) * 9999) * 10000;
            return x - Math.floor(x);
          };
          return (
            <div
              key={i}
              className="particle"
              style={{
                left: `${s(1) * 100}%`,
                bottom: 0,
                animation: `float-up ${6 + s(7) * 8}s linear infinite`,
                animationDelay: `${s(13) * 6}s`,
              }}
            />
          );
        })}
      </div>

      <h1 className="magic-title animate-text-glow text-center text-2xl sm:text-3xl md:text-5xl font-bold tracking-widest px-6">
        Magic is about to begin…
      </h1>

      {/* Wand loading bar */}
      <div className="mt-16 w-[280px] md:w-[420px]">
        <div className="relative h-[3px] w-full bg-gold/20 rounded-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold to-gold-bright rounded-full"
            style={{
              width: `${progress}%`,
              boxShadow: "0 0 20px var(--gold-bright), 0 0 40px var(--gold)",
              transition: "width 0.1s linear",
            }}
          />
          {/* wand tip */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold-bright"
            style={{
              left: `${progress}%`,
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 30px var(--gold-bright), 0 0 60px var(--gold)",
            }}
          />
        </div>
        <p
          className="mt-6 text-center text-xs tracking-[0.4em] text-gold/80"
          style={{ fontFamily: "var(--font-magic)" }}
        >
          {Math.min(100, Math.floor(progress))}%
        </p>
      </div>
    </div>
  );
}
