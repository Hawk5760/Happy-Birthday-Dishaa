import { useEffect, useRef } from "react";
import landscape from "@/assets/highland-landscape.jpg";
import train from "@/assets/hogwarts-express.png";

// Deterministic pseudo-random for SSR safety
const seeded = (n: number) => {
  const x = Math.sin(n * 9999) * 10000;
  return x - Math.floor(x);
};

const STEAM = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  delay: seeded(i + 1) * 4,
  duration: 3 + seeded(i + 7) * 3,
  size: 40 + seeded(i + 13) * 60,
  drift: -30 + seeded(i + 19) * 60,
}));

export function HogwartsExpress() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.15 },
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scroll-fade-in relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh] overflow-hidden z-10 my-12 md:my-20"
      aria-label="Hogwarts Express"
    >
      {/* Sky / parallax landscape — fixed attachment only on md+ (iOS Safari can't handle it well) */}
      <div
        className="absolute inset-0 bg-cover bg-center hero-parallax"
        style={{
          backgroundImage: `linear-gradient(180deg, oklch(0.05 0.02 270 / 0.35), oklch(0.05 0.02 270 / 0.85)), url(${landscape})`,
        }}
      />

      {/* Foreground hills (slow parallax pan) */}
      <div className="absolute bottom-0 left-0 w-[200%] h-20 md:h-32 train-hills" />

      {/* Tracks */}
      <div className="absolute bottom-12 md:bottom-16 left-0 w-full h-[2px] bg-gold/30" />
      <div className="absolute bottom-[44px] md:bottom-[60px] left-0 w-full h-[2px] bg-gold/20" />

      {/* Caption */}
      <div className="absolute top-6 md:top-10 left-0 right-0 text-center z-20 px-3">
        <p
          className="text-[10px] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.5em] text-gold/70 uppercase mb-2 md:mb-3"
          style={{ fontFamily: "var(--font-magic)" }}
        >
          Platform Nine and Three-Quarters
        </p>
        <h3 className="magic-title text-2xl sm:text-3xl md:text-5xl font-bold animate-text-glow">
          The Hogwarts Express
        </h3>
        <p
          className="mt-2 md:mt-3 text-foreground/80 italic text-xs sm:text-sm md:text-base"
          style={{ fontFamily: "var(--font-letter)" }}
        >
          All aboard, Dishaa — agla chapter wait kar raha hai.
        </p>
      </div>

      {/* Train */}
      <div className="absolute bottom-8 md:bottom-12 left-0 w-full h-32 md:h-48 z-10 pointer-events-none">
        <div className="train-runner relative h-full">
          {/* Steam puffs anchored above the smokestack */}
          <div className="absolute bottom-24 md:bottom-32 left-[8%]">
            {STEAM.map((s) => (
              <span
                key={s.id}
                className="steam-puff"
                style={{
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  animationDelay: `${s.delay}s`,
                  animationDuration: `${s.duration}s`,
                  ["--drift" as string]: `${s.drift}px`,
                }}
              />
            ))}
          </div>

          <img
            src={train}
            alt="Hogwarts Express"
            loading="lazy"
            className="absolute bottom-0 left-0 h-28 sm:h-36 md:h-52 w-auto train-bob"
            style={{ transform: "scaleX(-1)" }}
          />
        </div>
      </div>
    </section>
  );
}
