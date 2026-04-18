import { useState } from "react";
import dishaa from "@/assets/dishaa.jpeg";

interface Props {
  name: string;
  onContinue: () => void;
}

export function HogwartsLetter({ name, onContinue }: Props) {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-3 sm:px-4 py-12 md:py-16 z-10">
      <div className="relative max-w-2xl w-full">
        {/* Wax seal — appears before opening */}
        {!opened && (
          <button
            onClick={() => setOpened(true)}
            className="group absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            aria-label="Open the letter"
          >
            <div
              className="relative flex h-32 w-32 items-center justify-center rounded-full text-4xl shadow-2xl transition-transform group-hover:scale-110 animate-glow-pulse overflow-hidden"
              style={{
                background: "radial-gradient(circle at 30% 30%, oklch(0.55 0.22 25), oklch(0.3 0.18 25))",
                fontFamily: "var(--font-magic)",
                color: "oklch(0.95 0.05 85)",
                textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                border: "3px solid var(--gold-bright)",
              }}
            >
              <img
                src={dishaa}
                alt="Dishaa"
                className="absolute inset-0 h-full w-full object-cover opacity-90"
              />
              <span className="relative z-10 text-5xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">H</span>
            </div>
            <p
              className="mt-6 text-center text-sm tracking-[0.3em] text-gold animate-pulse"
              style={{ fontFamily: "var(--font-magic)" }}
            >
              CLICK TO OPEN
            </p>
          </button>
        )}

        {/* The letter */}
        <article
          className={`parchment-bg relative rounded-sm p-5 sm:p-8 md:p-14 transition-all duration-1000 ${
            opened ? "opacity-100 scale-100" : "opacity-30 scale-95 blur-sm"
          }`}
          style={{ minHeight: "60vh" }}
        >
          <div className="relative z-10">
            {/* Dishaa photo crest — inline on mobile, floating on desktop */}
            <div className="flex justify-center md:block md:absolute md:-top-4 md:-right-4 md:z-20 mb-4 md:mb-0">
              <div
                className="relative h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-full overflow-hidden shadow-xl"
                style={{
                  border: "3px solid oklch(0.45 0.18 40)",
                  boxShadow: "0 0 30px oklch(0.78 0.14 80 / 60%), inset 0 0 10px rgba(0,0,0,0.3)",
                }}
              >
                <img src={dishaa} alt="Dishaa" className="h-full w-full object-cover" />
                <span
                  className="absolute inset-0 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-bold text-gold-bright drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
                  style={{ fontFamily: "var(--font-magic)", background: "rgba(0,0,0,0.25)" }}
                >
                  H
                </span>
              </div>
            </div>

            <header className="text-center mb-8 md:pr-24">
              <p
                className="text-xs md:text-sm tracking-[0.4em] uppercase"
                style={{ fontFamily: "var(--font-magic)", color: "oklch(0.3 0.1 40)" }}
              >
                Hogwarts School
              </p>
              <p
                className="text-[10px] md:text-xs tracking-[0.3em] uppercase mt-1"
                style={{ fontFamily: "var(--font-magic)", color: "oklch(0.4 0.08 40)" }}
              >
                of Witchcraft & Wizardry
              </p>
              <div className="mt-3 mx-auto h-px w-32 bg-ink/40" />
            </header>

            <div className="space-y-4 md:space-y-5 text-sm md:text-lg leading-relaxed" style={{ fontFamily: "var(--font-letter)" }}>
              <p className="italic text-lg md:text-2xl">Dear Miss {name},</p>

              <p>
                We are most delighted to inform you that on this very auspicious day, the entire magical world pauses
                to celebrate <em>you</em>. The candles in the Great Hall burn a little brighter, the enchanted ceiling
                arranges its stars into your name, and every portrait in the castle is humming a quiet birthday tune
                in your honour.
              </p>

              <p>
                The Headmaster has personally requested that today be marked as a feast day. House-elves are baking
                treacle tarts shaped like your initials, the owls of the Owlery have been circling since dawn with
                blessings, and even Peeves has agreed — most reluctantly — not to cause any mischief in your name.
              </p>

              <p>
                The Sorting Hat has been whispering wonderful things about your courage, your kindness, and that
                spark of magic only you carry. The stars above the Astronomy Tower foretold your arrival long ago,
                and the castle itself has been waiting to wish you well.
              </p>

              <p className="pt-2">
                Therefore, on behalf of every wand, every spellbook, every staircase that moves, and every magical
                creature in the Forbidden Forest — Hogwarts School of Witchcraft & Wizardry wishes you the most
                magical birthday in all the realms. ✨
              </p>

              <p className="pt-4 text-right italic" style={{ fontFamily: "var(--font-letter)", fontStyle: "italic" }}>
                Yours most sincerely,<br />
                <span className="text-xl md:text-2xl" style={{ fontFamily: "'Brush Script MT', cursive" }}>
                  Hogwarts School of Witchcraft & Wizardry
                </span>
              </p>
            </div>

            <div className="mt-12 flex justify-center">
              <button
                onClick={onContinue}
                disabled={!opened}
                className="btn-magic disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ✦ Begin Your Journey ✦
              </button>
            </div>
          </div>

          {/* Torn corners */}
          <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-ink/20 to-transparent rounded-tl-sm" />
          <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-ink/20 to-transparent rounded-br-sm" />
        </article>
      </div>
    </section>
  );
}
