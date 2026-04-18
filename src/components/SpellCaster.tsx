import { useEffect, useState } from "react";

const SPELLS: Record<string, { kind: "lumos" | "alohomora" | "always"; msg: string }> = {
  lumos: {
    kind: "lumos",
    msg: "Lumos! Even the darkest, dullest day lights up the moment you walk in, yaar.",
  },
  alohomora: {
    kind: "alohomora",
    msg: "Alohomora — and just like that, a secret unlocked: you are honestly the best thing in my life. Not even being dramatic, it's the truth.",
  },
  always: {
    kind: "always",
    msg: "After all this time? Always, Dishaa. Always your bestie. Always cheering for you. Always one call away.",
  },
};

export function SpellCaster() {
  const [input, setInput] = useState("");
  const [active, setActive] = useState<(typeof SPELLS)[string] | null>(null);
  const [lumosOn, setLumosOn] = useState(false);

  const cast = () => {
    const spell = SPELLS[input.trim().toLowerCase()];
    if (spell) {
      setActive(spell);
      if (spell.kind === "lumos") setLumosOn(true);
      setInput("");
    } else if (input.trim()) {
      setActive({
        kind: "lumos",
        msg: `Hmm… "${input}" toh koi spell nahi hai meri list mein. Try whispering: Lumos, Alohomora, ya Always.`,
      });
    }
  };

  useEffect(() => {
    if (lumosOn) {
      const t = setTimeout(() => setLumosOn(false), 4000);
      return () => clearTimeout(t);
    }
  }, [lumosOn]);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-3 sm:px-4 py-16 md:py-20 z-10">
      {/* Lumos overlay */}
      {lumosOn && (
        <div
          className="fixed inset-0 z-30 pointer-events-none animate-fade-in"
          style={{
            background:
              "radial-gradient(circle at center, oklch(0.95 0.15 85 / 0.8), oklch(0.95 0.15 85 / 0.3) 30%, transparent 70%)",
          }}
        />
      )}

      <div className="text-center mb-8 md:mb-10 relative z-10">
        <p className="text-[10px] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.4em] text-gold/70 uppercase mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)" }}>
          Defense Against the Ordinary
        </p>
        <h2 className="magic-title text-3xl sm:text-4xl md:text-6xl font-bold mb-3 md:mb-4">Cast a Spell</h2>
        <p className="text-muted-foreground italic text-sm md:text-base px-2">Try: <em>Lumos</em>, <em>Alohomora</em>, <em>Always</em></p>
      </div>

      <div className="w-full max-w-lg relative z-10">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && cast()}
            placeholder="Whisper your spell…"
            className="flex-1 bg-input/60 border border-gold/30 rounded-sm px-4 sm:px-5 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold-bright focus:shadow-[0_0_20px_var(--gold)] text-base"
            style={{ fontFamily: "var(--font-letter)" }}
          />
          <button onClick={cast} className="btn-magic !px-6 text-xs sm:text-sm">
            Cast
          </button>
        </div>

        {active && (
          <div
            key={active.msg}
            className="mt-6 md:mt-8 parchment-bg rounded-sm p-5 sm:p-6 md:p-8 text-center animate-fade-in-up"
          >
            <p className="text-base sm:text-lg md:text-xl italic leading-relaxed" style={{ fontFamily: "var(--font-letter)", color: "var(--ink)" }}>
              {active.msg}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
