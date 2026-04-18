import { useState } from "react";

const HOUSES = [
  {
    id: "gryffindor",
    name: "Gryffindor",
    motto: "Courage. Daring. Heart.",
    color: "var(--gryffindor)",
    glow: "oklch(0.55 0.22 28)",
    crest: "🦁",
    reason:
      "because yaar, you have that crazy brave heart — the one that just jumps into things even when everyone else is overthinking. And honestly, you make me a little braver too.",
  },
  {
    id: "ravenclaw",
    name: "Ravenclaw",
    motto: "Wit. Wisdom. Wonder.",
    color: "var(--ravenclaw)",
    glow: "oklch(0.45 0.2 250)",
    crest: "🦅",
    reason:
      "because your brain is honestly something else. The way you think about things, the random philosophical 2 a.m. talks — only my Dishaa can do that.",
  },
  {
    id: "hufflepuff",
    name: "Hufflepuff",
    motto: "Loyalty. Kindness. Joy.",
    color: "var(--hufflepuff)",
    glow: "oklch(0.85 0.18 85)",
    crest: "🦡",
    reason:
      "because you are literally the most loyal human I know. You stayed when others didn't, you always show up, and you are the reason I believe good people still exist.",
  },
  {
    id: "slytherin",
    name: "Slytherin",
    motto: "Ambition. Cunning. Fire.",
    color: "var(--slytherin)",
    glow: "oklch(0.5 0.18 155)",
    crest: "🐍",
    reason:
      "because you've got that quiet fire, that don't-mess-with-me energy. You know what you want and one day you're going to take over the world — and I'll be there clapping the loudest.",
  },
];

export function HouseSelection({ onContinue }: { onContinue: () => void }) {
  const [selected, setSelected] = useState<(typeof HOUSES)[number] | null>(null);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-3 sm:px-4 py-16 md:py-20 z-10">
      <div className="text-center mb-8 md:mb-12 animate-fade-in-up">
        <p className="text-[10px] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.4em] text-gold/70 uppercase mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)" }}>
          The Sorting Ceremony
        </p>
        <h2 className="magic-title text-3xl sm:text-4xl md:text-6xl font-bold mb-3 md:mb-4">Choose Your House, Dishaa</h2>
        <p className="text-muted-foreground max-w-xl mx-auto italic text-sm sm:text-base md:text-lg px-2">
          The Sorting Hat already knows where you belong, but go on… pick one. I'm curious.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-5xl w-full">
        {HOUSES.map((h) => {
          const isSelected = selected?.id === h.id;
          return (
            <button
              key={h.id}
              onClick={() => setSelected(h)}
              className={`group relative overflow-hidden rounded-lg border-2 p-4 sm:p-6 md:p-8 text-center transition-all duration-500 ${
                isSelected ? "scale-105" : "active:scale-95 md:hover:scale-105"
              }`}
              style={{
                borderColor: isSelected ? h.glow : "oklch(0.3 0.04 80 / 30%)",
                background: `linear-gradient(180deg, ${h.color} 0%, oklch(0.1 0.02 270) 100%)`,
                boxShadow: isSelected ? `0 0 60px ${h.glow}, inset 0 0 40px ${h.glow}` : "none",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: `inset 0 0 60px ${h.glow}` }}
              />
              <div className="relative z-10">
                <div className="text-4xl sm:text-5xl md:text-6xl mb-2 md:mb-3 transition-transform group-hover:scale-110">{h.crest}</div>
                <h3 className="text-base sm:text-xl md:text-2xl font-bold text-gold-bright mb-1 md:mb-2" style={{ fontFamily: "var(--font-magic)" }}>
                  {h.name}
                </h3>
                <p className="text-[10px] sm:text-xs md:text-sm text-foreground/80 italic">{h.motto}</p>
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          className="mt-8 md:mt-12 max-w-2xl text-center animate-fade-in-up parchment-bg rounded-sm p-5 sm:p-8 md:p-10 mx-2"
          key={selected.id}
        >
          <p className="text-xl sm:text-2xl md:text-3xl mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)", color: "oklch(0.25 0.1 40)" }}>
            You belong to <span style={{ color: selected.glow }}>{selected.name}</span>
          </p>
          <p className="text-sm sm:text-lg md:text-xl leading-relaxed" style={{ fontFamily: "var(--font-letter)", color: "var(--ink)" }}>
            …{selected.reason}
          </p>
          <button onClick={onContinue} className="btn-magic mt-6 md:mt-8 text-xs sm:text-sm">
            Continue the Journey →
          </button>
        </div>
      )}
    </section>
  );
}
