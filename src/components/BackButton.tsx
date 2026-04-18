interface Props {
  onBack: () => void;
  label?: string;
}

export function BackButton({ onBack, label = "Back" }: Props) {
  return (
    <button
      onClick={onBack}
      className="fixed top-3 left-3 sm:top-6 sm:left-6 z-50 flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-gold/60 bg-background/80 backdrop-blur-sm text-gold-bright hover:shadow-[var(--shadow-glow)] hover:border-gold-bright transition text-[10px] sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase"
      style={{ fontFamily: "var(--font-magic)" }}
      aria-label={label}
    >
      <span aria-hidden>←</span> {label}
    </button>
  );
}
