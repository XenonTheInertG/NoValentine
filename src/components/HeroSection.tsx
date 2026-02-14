import { useState, useRef, useCallback } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const [said, setSaid] = useState(false);
  const noRef = useRef<HTMLButtonElement>(null);

  const handleYes = useCallback(() => {
    setSaid(true);
    // confetti burst
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.5 } }), 300);
  }, []);

  const handleNoHover = useCallback(() => {
    if (!noRef.current) return;
    const btn = noRef.current;
    const parent = btn.parentElement;
    if (!parent) return;
    const parentRect = parent.getBoundingClientRect();
    const maxX = parentRect.width - btn.offsetWidth;
    const maxY = parentRect.height - btn.offsetHeight;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    btn.style.position = "absolute";
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    btn.style.transition = "all 0.3s ease";
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto" style={{ animation: "fade-in-up 1s ease-out" }}>
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-gradient-valentine mb-6 leading-tight">
          Will You Be My Valentine?
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-12 font-body">
          Because every day feels better with you 💕
        </p>

        {said ? (
          <div style={{ animation: "fade-in-up 0.5s ease-out" }}>
            <div className="text-6xl mb-4" style={{ animation: "pulse-heart 1s ease-in-out infinite" }}>
              💖
            </div>
            <p className="text-2xl font-display text-primary font-semibold">
              Yay! You just made my heart explode! 🎉💘
            </p>
          </div>
        ) : (
          <div className="relative" style={{ minHeight: "120px" }}>
            <div className="flex gap-6 justify-center items-center">
              <Button
                onClick={handleYes}
                className="px-10 py-6 text-lg rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Yes 💖
              </Button>
              <Button
                ref={noRef}
                variant="outline"
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoHover}
                className="px-10 py-6 text-lg rounded-full border-primary/30 text-muted-foreground hover:text-muted-foreground"
              >
                No 😢
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
