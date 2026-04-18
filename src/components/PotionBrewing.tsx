import { useState } from "react";

const INGREDIENTS = [
  { id: "love", name: "Love", emoji: "💗", color: "oklch(0.7 0.2 0)" },
  { id: "laughter", name: "Laughter", emoji: "✨", color: "oklch(0.85 0.18 85)" },
  { id: "memories", name: "Memories", emoji: "📜", color: "oklch(0.65 0.12 60)" },
  { id: "magic", name: "Magic", emoji: "🪄", color: "oklch(0.55 0.2 280)" },
];

export function PotionBrewing() {
  const [selected, setSelected] = useState<string[]>([]);
  const [brewed, setBrewed] = useState(false);

  const toggle = (id: string) => {
    if (brewed) return;
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };

  const brew = () => {
    if (selected.length > 0) setBrewed(true);
  };

  const reset = () => {
    setSelected([]);
    setBrewed(false);
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-3 sm:px-4 py-16 md:py-20 z-10">
      <div className="text-center mb-8 md:mb-10">
        <p className="text-[10px] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.4em] text-gold/70 uppercase mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)" }}>
          Potions Class
        </p>
        <h2 className="magic-title text-3xl sm:text-4xl md:text-6xl font-bold mb-3 md:mb-4">Brew Your Birthday Potion</h2>
        <p className="text-muted-foreground italic max-w-lg mx-auto text-sm md:text-base px-2">Pick the things you want more of this year, yaar.</p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 max-w-5xl w-full">
        {/* Cauldron */}
        <div className="relative flex-shrink-0">
          <div
            className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-b-full border-4 border-gold/60 overflow-hidden"
            style={{
              background: brewed
                ? "radial-gradient(circle at 50% 30%, oklch(0.85 0.16 85), oklch(0.5 0.2 60))"
                : selected.length > 0
                  ? `radial-gradient(circle at 50% 30%, ${INGREDIENTS.find((i) => i.id === selected[selected.length - 1])?.color}, oklch(0.15 0.04 270))`
                  : "radial-gradient(circle at 50% 30%, oklch(0.2 0.04 270), oklch(0.08 0.02 270))",
              boxShadow: "inset 0 -20px 40px oklch(0 0 0 / 0.6), 0 0 60px oklch(0.5 0.15 80 / 0.3)",
              transition: "background 1s ease",
            }}
          >
            {/* Bubbles */}
            {selected.length > 0 &&
              Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-white/40"
                  style={{
                    bottom: "20%",
                    left: `${20 + Math.random() * 60}%`,
                    width: `${6 + Math.random() * 10}px`,
                    height: `${6 + Math.random() * 10}px`,
                    animation: `bubble-rise ${2 + Math.random() * 2}s ease-in infinite`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}
                />
              ))}
          </div>
          {/* Stand */}
          <div className="mx-auto mt-2 w-3/4 h-3 bg-gold/30 rounded-full" />
        </div>

        {/* Ingredients */}
        <div className="flex-1 w-full">
          {!brewed ? (
            <>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-5 md:mb-6">
                {INGREDIENTS.map((ing) => {
                  const isOn = selected.includes(ing.id);
                  return (
                    <button
                      key={ing.id}
                      onClick={() => toggle(ing.id)}
                      className={`relative p-4 sm:p-5 rounded-lg border-2 transition-all duration-300 ${
                        isOn ? "scale-105" : "active:scale-95 md:hover:scale-105"
                      }`}
                      style={{
                        borderColor: isOn ? ing.color : "oklch(0.3 0.04 80 / 30%)",
                        background: isOn ? `${ing.color}` : "oklch(0.12 0.025 270)",
                        boxShadow: isOn ? `0 0 30px ${ing.color}` : "none",
                      }}
                    >
                      <div className="text-3xl sm:text-4xl mb-1 sm:mb-2">{ing.emoji}</div>
                      <p
                        className="text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase font-bold"
                        style={{ fontFamily: "var(--font-magic)", color: isOn ? "oklch(0.1 0.02 270)" : "var(--gold-bright)" }}
                      >
                        {ing.name}
                      </p>
                    </button>
                  );
                })}
              </div>
              <button onClick={brew} disabled={selected.length === 0} className="btn-magic w-full disabled:opacity-30 text-xs sm:text-sm">
                ⚗️ Mix the Potion
              </button>
            </>
          ) : (
            <div className="parchment-bg rounded-sm p-5 sm:p-8 animate-fade-in-up text-center">
              <p className="text-[10px] sm:text-xs tracking-[0.3em] uppercase mb-2 sm:mb-3" style={{ fontFamily: "var(--font-magic)", color: "oklch(0.4 0.1 40)" }}>
                Result
              </p>
              <h3 className="text-xl sm:text-2xl md:text-3xl mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)", color: "var(--ink)" }}>
                Potion of Pure Happiness ✨
              </h3>
              <p className="text-base sm:text-lg italic leading-relaxed" style={{ fontFamily: "var(--font-letter)", color: "var(--ink)" }}>
                Ek sip and you'd taste every silent birthday wish I've sent you over the years. May this year be soft,
                wild, full of stupid laughs with me, and ridiculously, ridiculously happy. You deserve all of it,
                Dishaa.
              </p>
              <button onClick={reset} className="btn-magic mt-5 md:mt-6 text-xs sm:text-sm">
                Brew Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
