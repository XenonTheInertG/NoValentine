import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Heart {
  id: number;
  x: number;
  y: number;
  popped: boolean;
}

const GAME_DURATION = 15;
const HEART_COUNT = 6;

const CatchMyLoveGame = () => {
  const [gameState, setGameState] = useState<"idle" | "playing" | "ended">("idle");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const areaRef = useRef<HTMLDivElement>(null);
  const heartIdCounter = useRef(0);

  const spawnHearts = useCallback(() => {
    const newHearts: Heart[] = Array.from({ length: HEART_COUNT }, () => ({
      id: heartIdCounter.current++,
      x: 10 + Math.random() * 75,
      y: 10 + Math.random() * 70,
      popped: false,
    }));
    setHearts(newHearts);
  }, []);

  const startGame = useCallback(() => {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setGameState("playing");
    spawnHearts();
  }, [spawnHearts]);

  // Timer
  useEffect(() => {
    if (gameState !== "playing") return;
    if (timeLeft <= 0) {
      setGameState("ended");
      return;
    }
    const interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [gameState, timeLeft]);

  // Respawn hearts periodically
  useEffect(() => {
    if (gameState !== "playing") return;
    const interval = setInterval(spawnHearts, 2500);
    return () => clearInterval(interval);
  }, [gameState, spawnHearts]);

  const popHeart = useCallback((id: number) => {
    setHearts((prev) => prev.map((h) => (h.id === id ? { ...h, popped: true } : h)));
    setScore((s) => s + 1);
  }, []);

  const getEndMessage = () => {
    if (score < 5) return { text: "Hmm… I need more love 😜", emoji: "💔" };
    if (score <= 10) return { text: "Okayyy you're trying 💕", emoji: "💗" };
    return { text: "Certified Love Champion 💘🔥", emoji: "🏆" };
  };

  return (
    <section className="py-24 px-4 flex justify-center">
      <Card className="max-w-lg w-full bg-card shadow-xl border-primary/10">
        <CardContent className="p-8">
          <h2 className="font-display text-2xl sm:text-3xl text-primary font-semibold text-center mb-6">
            🎮 Catch My Love
          </h2>

          {gameState === "idle" && (
            <div className="text-center" style={{ animation: "fade-in-up 0.5s ease-out" }}>
              <p className="text-muted-foreground mb-6 font-body">
                Click the floating hearts as fast as you can! You have 15 seconds 💕
              </p>
              <Button onClick={startGame} className="rounded-full px-8 py-5 text-lg bg-primary text-primary-foreground">
                Start Game 💖
              </Button>
            </div>
          )}

          {gameState === "playing" && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <div className="bg-valentine-blush rounded-full px-4 py-2 font-body font-semibold text-primary">
                  Score: {score}
                </div>
                <div className="bg-valentine-blush rounded-full px-4 py-2 font-body font-semibold text-accent">
                  ⏰ {timeLeft}s
                </div>
              </div>
              <div
                ref={areaRef}
                className="relative bg-valentine-pink-light rounded-2xl overflow-hidden"
                style={{ height: "300px" }}
              >
                {hearts.map(
                  (h) =>
                    !h.popped && (
                      <button
                        key={h.id}
                        onClick={() => popHeart(h.id)}
                        className="absolute text-3xl cursor-pointer transition-transform hover:scale-125 select-none focus:outline-none"
                        style={{
                          left: `${h.x}%`,
                          top: `${h.y}%`,
                          animation: `game-heart-float 3s ease-in-out infinite`,
                          ["--dx1" as string]: `${(Math.random() - 0.5) * 40}px`,
                          ["--dy1" as string]: `${(Math.random() - 0.5) * 30}px`,
                          ["--dx2" as string]: `${(Math.random() - 0.5) * 40}px`,
                          ["--dy2" as string]: `${(Math.random() - 0.5) * 30}px`,
                          ["--dx3" as string]: `${(Math.random() - 0.5) * 40}px`,
                          ["--dy3" as string]: `${(Math.random() - 0.5) * 30}px`,
                        }}
                      >
                        💖
                      </button>
                    )
                )}
                {hearts.map(
                  (h) =>
                    h.popped && (
                      <span
                        key={`pop-${h.id}`}
                        className="absolute text-3xl pointer-events-none"
                        style={{
                          left: `${h.x}%`,
                          top: `${h.y}%`,
                          animation: "pop 0.4s ease-out forwards",
                        }}
                      >
                        ✨
                      </span>
                    )
                )}
              </div>
            </div>
          )}

          {gameState === "ended" && (
            <div className="text-center" style={{ animation: "fade-in-up 0.5s ease-out" }}>
              <div
                className="text-7xl mb-4"
                style={{ animation: "pulse-heart 1s ease-in-out infinite" }}
              >
                {getEndMessage().emoji}
              </div>
              <p className="font-display text-xl text-primary font-semibold mb-2">
                {getEndMessage().text}
              </p>
              <p className="text-muted-foreground mb-6 font-body">
                You caught <span className="font-bold text-primary">{score}</span> hearts!
              </p>
              <Button onClick={startGame} className="rounded-full px-8 py-5 bg-primary text-primary-foreground">
                Play Again 🔄
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default CatchMyLoveGame;
