import { useMemo } from "react";

const FloatingHearts = () => {
  const hearts = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: 12 + Math.random() * 20,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 15,
      opacity: 0.08 + Math.random() * 0.12,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute"
          style={{
            left: h.left,
            bottom: "-40px",
            fontSize: `${h.size}px`,
            opacity: h.opacity,
            animation: `float-up ${h.duration}s ${h.delay}s linear infinite`,
          }}
        >
          💕
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
