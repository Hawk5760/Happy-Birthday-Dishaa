import nightSky from "@/assets/night-sky.jpg";

export function FinalEnding({ name }: { name: string }) {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-20 md:py-32 z-10 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(180deg, oklch(0.05 0.02 270 / 0.7), oklch(0.05 0.02 270 / 0.95)), url(${nightSky})`,
        }}
      />

      <div className="relative z-10 text-center max-w-3xl">
        <p className="text-[10px] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.5em] text-gold/70 uppercase mb-4 md:mb-6" style={{ fontFamily: "var(--font-magic)" }}>
          The Final Page
        </p>
        <h2
          className="magic-title text-3xl sm:text-4xl md:text-7xl font-bold leading-tight mb-8 md:mb-10 animate-text-glow"
        >
          Happy Birthday,<br />{name}.
        </h2>

        <div className="mx-auto h-px w-20 md:w-24 bg-gold/50 mb-8 md:mb-10" />

        <p
          className="text-lg sm:text-xl md:text-3xl italic leading-relaxed text-foreground/95 mb-6 md:mb-8 px-2"
          style={{ fontFamily: "var(--font-letter)" }}
        >
          "In a world full of charms, potions and prophecies,<br />
          <span className="magic-title not-italic font-bold">{name}</span> remains the rarest magic of all."
        </p>

        <p className="text-sm sm:text-base md:text-lg text-muted-foreground italic max-w-xl mx-auto leading-relaxed mb-10 md:mb-12 px-2" style={{ fontFamily: "var(--font-body)" }}>
          From every owl in the Owlery, every candle in the Great Hall, every staircase that shifts and every star
          above the castle — Hogwarts School of Witchcraft & Wizardry wishes you a birthday as boundless as magic
          itself. May this year bring you joy, courage, and a little bit of mischief.
        </p>

        <p className="text-xs sm:text-sm tracking-[0.3em] sm:tracking-[0.4em] text-gold uppercase" style={{ fontFamily: "var(--font-magic)" }}>
          ✦ Mischief Managed ✦
        </p>
      </div>
    </section>
  );
}
