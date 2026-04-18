import { useEffect, useMemo, useState } from "react";

// Deterministic seed → safe for SSR
const seeded = (n: number) => {
  const x = Math.sin(n * 9999) * 10000;
  return x - Math.floor(x);
};

interface Props {
  candleCount?: number;
  particleCount?: number;
}

export function MagicalBackground({ candleCount = 18, particleCount = 30 }: Props) {
  // Only render after mount to avoid SSR hydration mismatches with random visuals
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const candles = useMemo(
    () =>
      Array.from({ length: candleCount }).map((_, i) => ({
        id: i,
        left: seeded(i + 1) * 100,
        top: seeded(i + 7) * 80,
        delay: seeded(i + 13) * 4,
        scale: 0.6 + seeded(i + 19) * 1.4,
      })),
    [candleCount],
  );

  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }).map((_, i) => ({
        id: i,
        left: seeded(i + 23) * 100,
        delay: seeded(i + 29) * 10,
        duration: 8 + seeded(i + 31) * 12,
        size: 1 + seeded(i + 37) * 3,
      })),
    [particleCount],
  );

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {candles.map((c) => (
        <div
          key={c.id}
          className="candle"
          style={{
            left: `${c.left}%`,
            top: `${c.top}%`,
            transform: `scale(${c.scale})`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            bottom: 0,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `float-up ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
