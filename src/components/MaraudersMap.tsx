import { useState } from "react";
import mapImg from "@/assets/marauders-map.jpg";

const LOCATIONS = [
  {
    id: "great-hall",
    name: "The Great Hall",
    pos: { top: "30%", left: "25%" },
    title: "Happy Birthday, my one and only bestie",
    body: "Agar I could light up one floating candle for every reason I'm lucky to have you, the Great Hall ka roof bhi kam pad jaaye. Today the whole castle is lit just for you, Dishaa.",
  },
  {
    id: "hogsmeade",
    name: "Hogsmeade",
    pos: { top: "20%", left: "70%" },
    title: "That One Memory I Keep Replaying",
    body: "Yaad hai woh din when we laughed so hard we literally forgot what was even funny? I think about it way more than you'd guess. Some memories are like butterbeer — they stay warm forever.",
  },
  {
    id: "forbidden-forest",
    name: "Forbidden Forest",
    pos: { top: "70%", left: "30%" },
    title: "Our Most Chaotic Moment",
    body: "There's that one story only we know about. The plan that went completely sideways. Your reaction. The way it became a whole legend between us. If we ever write a book together, this is chapter one for sure.",
  },
  {
    id: "common-room",
    name: "Common Room",
    pos: { top: "65%", left: "75%" },
    title: "Bas Tere Liye",
    body: "You are the person I'd choose for every late-night couch conversation, every random rant, every silly fight. You're my only real friend, and honestly that's enough — because you're worth a hundred. Don't ever change, okay?",
  },
];

export function MaraudersMap() {
  const [revealed, setRevealed] = useState(false);
  const [active, setActive] = useState<(typeof LOCATIONS)[number] | null>(null);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-3 sm:px-4 py-16 md:py-20 z-10">
      <div className="text-center mb-8 md:mb-10">
        <p className="text-[10px] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.4em] text-gold/70 uppercase mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)" }}>
          Mischief Managed
        </p>
        <h2 className="magic-title text-3xl sm:text-4xl md:text-6xl font-bold mb-3 md:mb-4">The Marauder's Map</h2>
        <p className="text-muted-foreground italic text-sm md:text-base px-2">Tap on the glowing dots to find little notes I left for you.</p>
      </div>

      <div className="relative w-full max-w-5xl aspect-[16/9] rounded-sm overflow-hidden border border-gold/30 shadow-[var(--shadow-deep)]">
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="absolute inset-0 z-20 flex items-center justify-center bg-background/95 group"
          >
            <p
              className="text-center text-base sm:text-xl md:text-3xl italic text-gold-bright animate-text-glow px-4 sm:px-6 max-w-2xl"
              style={{ fontFamily: "var(--font-letter)" }}
            >
              "I solemnly swear<br />that I am up to no good."
              <span className="block mt-4 md:mt-6 text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] not-italic text-gold/70 group-hover:text-gold-bright transition" style={{ fontFamily: "var(--font-magic)" }}>
                ✦ TAP TO REVEAL ✦
              </span>
            </p>
          </button>
        ) : null}

        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            revealed ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${mapImg})` }}
        />

        {revealed &&
          LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setActive(loc)}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 group p-2"
              style={{ top: loc.pos.top, left: loc.pos.left }}
              aria-label={loc.name}
            >
              <div className="relative">
                <div
                  className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gold-bright animate-glow-pulse"
                  style={{ boxShadow: "0 0 20px var(--gold-bright)" }}
                />
                <span
                  className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[9px] sm:text-[10px] md:text-xs tracking-[0.2em] uppercase text-ink bg-parchment px-2 py-0.5 rounded-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition"
                  style={{ fontFamily: "var(--font-magic)" }}
                >
                  {loc.name}
                </span>
              </div>
            </button>
          ))}
      </div>

      {/* Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-sm p-3 sm:p-4 animate-fade-in"
          onClick={() => setActive(null)}
        >
          <div
            className="parchment-bg max-w-lg w-full rounded-sm p-5 sm:p-8 md:p-10 relative animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActive(null)}
              className="absolute top-2 right-3 text-ink/60 hover:text-ink text-2xl leading-none p-1"
              aria-label="Close"
            >
              ×
            </button>
            <p className="text-[10px] sm:text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "var(--font-magic)", color: "oklch(0.4 0.1 40)" }}>
              {active.name}
            </p>
            <h3 className="text-xl sm:text-2xl md:text-3xl mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)", color: "var(--ink)" }}>
              {active.title}
            </h3>
            <p className="text-base sm:text-lg leading-relaxed italic" style={{ fontFamily: "var(--font-letter)", color: "var(--ink)" }}>
              {active.body}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
