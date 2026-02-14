import { useState, useRef, useCallback } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Heart, PartyPopper } from "lucide-react";

const HeroSection = () => {
  const [said, setSaid] = useState(false);
  const noRef = useRef<HTMLButtonElement>(null);

  const handleYes = useCallback(() => {
    setSaid(true);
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
      <div className="text-center max-w-3xl mx-auto" style={{ animation: "fade-in-up 1s ease-out" }}>
        <h1 className="font-display text-7xl sm:text-8xl md:text-9xl font-bold text-gradient-valentine mb-8 leading-tight">
          Will You Be My Valentine?
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-14 font-body">
          Because every day feels better with you <Heart className="inline w-6 h-6 sm:w-7 sm:h-7 fill-current text-primary" />
        </p>

        {said ? (
          <div style={{ animation: "fade-in-up 0.5s ease-out" }}>
            <div className="mb-6 flex justify-center" style={{ animation: "pulse-heart 1s ease-in-out infinite" }}>
              <Heart className="w-20 h-20 sm:w-24 sm:h-24 text-primary fill-current" />
            </div>
            <p className="text-3xl sm:text-4xl font-display text-primary font-semibold flex items-center justify-center gap-3 flex-wrap">
              Yay! You just made my heart explode! <PartyPopper className="w-8 h-8 sm:w-10 sm:h-10" />
            </p>
          </div>
        ) : (
          <div className="relative" style={{ minHeight: "140px" }}>
            <div className="flex gap-6 justify-center items-center">
              <Button
                onClick={handleYes}
                className="px-12 py-7 text-xl sm:text-2xl rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
              >
                Yes <Heart className="w-6 h-6 fill-current" />
              </Button>
              <Button
                ref={noRef}
                variant="outline"
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoHover}
                className="px-12 py-7 text-xl sm:text-2xl rounded-full border-primary/30 text-muted-foreground hover:text-muted-foreground"
              >
                No
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
