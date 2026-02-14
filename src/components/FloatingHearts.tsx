import { useMemo } from "react";

const HeartSvg = ({ size, opacity, className, style }: { size: number; opacity: number; className?: string; style?: React.CSSProperties }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="hsl(330, 85%, 35%)"
    className={className}
    style={{ opacity, ...style }}
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const FloatingHearts = () => {
  const floatingHearts = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: 16 + Math.random() * 28,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 15,
      opacity: 0.06 + Math.random() * 0.08,
    }));
  }, []);

  const scatteredHearts = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      top: `${5 + Math.random() * 90}%`,
      size: 40 + Math.random() * 80,
      rotation: Math.random() * 360,
      opacity: 0.03 + Math.random() * 0.04,
    }));
  }, []);

  return (
    <>
      {/* Static scattered large hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {scatteredHearts.map((h) => (
          <HeartSvg
            key={`static-${h.id}`}
            size={h.size}
            opacity={h.opacity}
            className="absolute"
            style={{
              left: h.left,
              top: h.top,
              transform: `rotate(${h.rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* Floating animated hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {floatingHearts.map((h) => (
          <div
            key={h.id}
            className="absolute"
            style={{
              left: h.left,
              bottom: "-40px",
              animation: `float-up ${h.duration}s ${h.delay}s linear infinite`,
            }}
          >
            <HeartSvg size={h.size} opacity={h.opacity} />
          </div>
        ))}
      </div>

      {/* Decorative banner ribbon at top */}
      <div className="fixed top-0 left-0 right-0 h-1 z-0" style={{
        background: `linear-gradient(90deg, transparent, hsl(330 85% 35% / 0.4), hsl(340 95% 38% / 0.4), hsl(330 85% 35% / 0.4), transparent)`
      }} />
    </>
  );
};

export default FloatingHearts;
