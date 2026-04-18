import { useState } from "react";

export function GoldenSnitch() {
  const [caught, setCaught] = useState(false);

  return (
    <>
      {!caught && (
        <button
          onClick={() => setCaught(true)}
          className="fixed z-40 cursor-pointer"
          style={{
            top: 0,
            left: 0,
            animation: "snitch-fly 14s ease-in-out infinite",
          }}
          aria-label="Catch the Golden Snitch"
        >
          <div className="relative">
            {/* Wings */}
            <div
              className="absolute -left-5 top-1/2 -translate-y-1/2 w-5 h-3 bg-white/80 rounded-full origin-right"
              style={{ animation: "wing-flap 0.15s ease-in-out infinite" }}
            />
            <div
              className="absolute -right-5 top-1/2 -translate-y-1/2 w-5 h-3 bg-white/80 rounded-full origin-left"
              style={{ animation: "wing-flap 0.15s ease-in-out infinite" }}
            />
            {/* Body */}
            <div
              className="w-5 h-5 rounded-full"
              style={{
                background: "radial-gradient(circle at 30% 30%, oklch(0.95 0.18 90), oklch(0.6 0.15 60))",
                boxShadow: "0 0 20px var(--gold-bright), 0 0 40px var(--gold)",
              }}
            />
          </div>
        </button>
      )}

      {caught && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm p-3 sm:p-4 animate-fade-in"
          onClick={() => setCaught(false)}
        >
          <div
            className="parchment-bg max-w-md w-full rounded-sm p-5 sm:p-8 md:p-10 text-center animate-fade-in-up relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setCaught(false)} className="absolute top-2 right-3 text-ink/60 hover:text-ink text-2xl leading-none p-1" aria-label="Close">
              ×
            </button>
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🏆</div>
            <h3 className="text-xl sm:text-2xl md:text-3xl mb-3 md:mb-4" style={{ fontFamily: "var(--font-magic)", color: "var(--ink)" }}>
              You caught the Snitch, Dishaa!
            </h3>
            <p className="text-base sm:text-lg italic leading-relaxed" style={{ fontFamily: "var(--font-letter)", color: "var(--ink)" }}>
              Of course you did. You've been catching impossible things your whole life — random opportunities, lost
              causes, my attention. Here's a tiny secret only the Snitch knows: you're loved, ridiculously, by your
              one and only bestie. <strong>Always.</strong>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
