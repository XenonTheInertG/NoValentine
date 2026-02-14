import { useState } from "react";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";

const DigitalRoseGift = () => {
  const [hasBloomed, setHasBloomed] = useState(false);

  const handleBloom = () => {
    if (hasBloomed) return;
    setHasBloomed(true);
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.5 },
      colors: ["#e11d48", "#f43f5e", "#fb7185", "#fda4af"],
    });
  };

  return (
    <section className="py-24 px-4 flex flex-col items-center justify-center">
      <div
        className={`rose-container cursor-pointer select-none ${hasBloomed ? "bloomed" : ""}`}
        onClick={handleBloom}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && handleBloom()}
        aria-label="Tap to bloom the rose"
      >
        {/* Stem */}
        <div className={`rose-stem ${hasBloomed ? "stem-animate" : ""}`}>
          <div className="rose-leaf rose-leaf-left" />
          <div className="rose-leaf rose-leaf-right" />
        </div>

        {/* Petals */}
        <div className="rose-head">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className={`rose-petal rose-petal-${i} ${hasBloomed ? "petal-animate" : ""}`}
              style={{ animationDelay: hasBloomed ? `${(i - 1) * 0.2}s` : undefined }}
            />
          ))}
          {/* Center bud */}
          <div className="rose-center" />
        </div>
      </div>

      {!hasBloomed && (
        <p className="mt-6 text-muted-foreground text-sm font-body animate-pulse">
          Tap to bloom
        </p>
      )}

      {hasBloomed && (
        <div className="mt-8 text-center animate-fade-in" style={{ animationDelay: "1.5s", animationFillMode: "both" }}>
          <p className="text-xl sm:text-2xl font-display text-foreground flex items-center justify-center gap-2">
            <Heart className="w-5 h-5 text-primary fill-current" style={{ animation: "pulse-heart 1.5s ease-in-out infinite" }} />
            This rose blooms for you, today and every day.
          </p>
        </div>
      )}
    </section>
  );
};

export default DigitalRoseGift;
