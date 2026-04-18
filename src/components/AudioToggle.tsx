import { useEffect, useRef, useState } from "react";

// Hedwig's Theme — served locally from /public for guaranteed playback
const AMBIENT_URL = "/audio/hedwigs-theme.mp3";

export function AudioToggle() {
  const [on, setOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!ref.current) {
      const a = new Audio(AMBIENT_URL);
      a.loop = true;
      a.volume = 0.35;
      a.preload = "auto";
      ref.current = a;
    }
    if (on) {
      setLoading(true);
      ref.current
        .play()
        .then(() => setLoading(false))
        .catch((err) => {
          console.warn("Audio play failed:", err);
          setLoading(false);
          setOn(false);
        });
    } else {
      ref.current.pause();
    }
  }, [on]);

  return (
    <button
      onClick={() => setOn((s) => !s)}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gold/60 bg-background/80 backdrop-blur-sm flex items-center justify-center text-gold-bright hover:shadow-[var(--shadow-glow)] transition text-base sm:text-lg"
      aria-label={on ? "Mute magical sound" : "Play magical sound"}
      title={on ? "Mute" : "Play music"}
    >
      {loading ? "⏳" : on ? "🔊" : "🔇"}
    </button>
  );
}
