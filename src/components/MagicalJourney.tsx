import { useEffect, useRef } from "react";
import hogwartsImg from "@/assets/hogwarts-night.jpg";

const CHAPTERS = [
  {
    title: "The Day The Stars Aligned",
    body: "On this very date, many years ago, the constellations above the Astronomy Tower shifted into a brand new pattern — and Professor Trelawney foretold the arrival of a most extraordinary witch named Dishaa. The magical world has been quietly grateful ever since.",
  },
  {
    title: "The Whispers of the Castle",
    body: "Every staircase at Hogwarts now leads, somehow, to a window that faces Dishaa's direction. The portraits gossip about her in hushed tones, the suits of armour bow as her name is spoken, and the Great Hall's enchanted ceiling rains gentle golden sparkles whenever someone wishes her well.",
  },
  {
    title: "A Gift From Every House",
    body: "Gryffindor offers her courage that never falters. Ravenclaw gifts her wisdom wrapped in starlight. Hufflepuff sends warmth, loyalty, and a thousand kind mornings. Slytherin presents ambition sharp enough to carve her name into history. All four houses, united, only for Dishaa.",
  },
  {
    title: "The Magic She Already Carries",
    body: "The Sorting Hat has confessed a secret — Dishaa was magical long before she ever heard of Hogwarts. Her laughter is a charm, her kindness a Patronus, her presence a spell no wand could ever cast. Today, the entire wizarding world simply pauses to thank the universe for her.",
  },
];

export function MagicalJourney() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.2 },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full z-10">
      {/* Parallax hero */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 hero-parallax"
          style={{
            backgroundImage: `linear-gradient(180deg, oklch(0.05 0.02 270 / 0.5), oklch(0.05 0.02 270 / 1)), url(${hogwartsImg})`,
          }}
        />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <p className="text-[10px] sm:text-xs md:text-sm tracking-[0.4em] sm:tracking-[0.5em] text-gold/70 uppercase mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)" }}>
            A Journey Through Memory
          </p>
          <h2 className="magic-title text-4xl sm:text-5xl md:text-7xl font-bold animate-text-glow">Our Story</h2>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-20 md:py-32 space-y-24 md:space-y-40">
        {CHAPTERS.map((c, i) => (
          <div
            key={c.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="scroll-fade-in text-center"
          >
            <p className="text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] text-gold/60 uppercase mb-2 md:mb-3" style={{ fontFamily: "var(--font-magic)" }}>
              Chapter {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="magic-title text-2xl sm:text-3xl md:text-5xl font-bold mb-4 md:mb-6">{c.title}</h3>
            <div className="mx-auto h-px w-20 md:w-24 bg-gold/40 mb-6 md:mb-8" />
            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-foreground/85 italic" style={{ fontFamily: "var(--font-body)" }}>
              {c.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
