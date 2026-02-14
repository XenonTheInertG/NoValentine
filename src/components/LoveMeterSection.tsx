import { useState, useEffect, useRef } from "react";
import { Heart, AlertTriangle } from "lucide-react";

const LoveMeterSection = () => {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started || value >= 100) {
      if (value >= 100) setOverflow(true);
      return;
    }
    const timeout = setTimeout(() => setValue((v) => Math.min(v + 1, 100)), 40);
    return () => clearTimeout(timeout);
  }, [started, value]);

  return (
    <section ref={ref} className="py-24 px-4 flex justify-center">
      <div className="max-w-md w-full text-center">
        <h2 className="font-display text-4xl sm:text-5xl text-primary font-semibold mb-4 flex items-center justify-center gap-2">
          <Heart className="w-10 h-10 fill-current" /> Love Meter
        </h2>
        <p className="text-xl sm:text-2xl text-muted-foreground font-body mb-8">
          Measuring how much I adore you…
        </p>
        <div className="w-full h-6 bg-muted rounded-full overflow-hidden mb-4 relative">
          <div
            className="h-full rounded-full transition-all duration-100 ease-out"
            style={{
              width: `${value}%`,
              background: `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))`,
            }}
          />
        </div>
        <p className="font-display text-3xl sm:text-4xl text-primary font-bold mb-2">{value}%</p>
        {overflow && (
          <div style={{ animation: "fade-in-up 0.5s ease-out" }}>
            <p
              className="text-accent font-display text-lg font-bold flex items-center justify-center gap-2"
              style={{ animation: "glitch 0.3s ease-in-out 3" }}
            >
              <AlertTriangle className="w-5 h-5" /> Error: Love overflow detected <Heart className="w-5 h-5 fill-current" />
            </p>
            <p className="text-muted-foreground text-sm mt-2 font-body">
              System cannot contain this much love. Shutting down…
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LoveMeterSection;
