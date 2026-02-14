import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Gamepad2, Clock, Trophy, HeartCrack, Sparkles, RotateCcw } from "lucide-react";

interface GameHeart {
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
  const [hearts, setHearts] = useState<GameHeart[]>([]);
  const areaRef = useRef<HTMLDivElement>(null);
  const heartIdCounter = useRef(0);

  const spawnHearts = useCallback(() => {
    const newHearts: GameHeart[] = Array.from({ length: HEART_COUNT }, () => ({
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

  useEffect(() => {
    if (gameState !== "playing") return;
    if (timeLeft <= 0) {
      setGameState("ended");
      return;
    }
    const interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [gameState, timeLeft]);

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
    if (score < 5) return { text: "Hmm… I need more love", icon: <HeartCrack className="w-20 h-20 text-primary" /> };
    if (score <= 10) return { text: "Okayyy you're trying", icon: <Heart className="w-20 h-20 text-primary fill-current" /> };
    return { text: "Certified Love Champion", icon: <Trophy className="w-20 h-20 text-primary" /> };
  };

  return (
    <section className="py-24 px-4 flex justify-center">
      <Card className="max-w-lg w-full bg-card shadow-xl border-primary/10">
        <CardContent className="p-8">
          <h2 className="font-display text-4xl sm:text-5xl text-primary font-semibold text-center mb-6 flex items-center justify-center gap-2">
            <Gamepad2 className="w-10 h-10" /> Catch My Love
          </h2>

          {gameState === "idle" && (
            <div className="text-center" style={{ animation: "fade-in-up 0.5s ease-out" }}>
              <p className="text-xl sm:text-2xl text-muted-foreground mb-6 font-body">
                Click the floating hearts as fast as you can! You have 15 seconds
              </p>
              <Button onClick={startGame} className="rounded-full px-8 py-5 text-lg bg-primary text-primary-foreground flex items-center gap-2 mx-auto">
                Start Game <Heart className="w-5 h-5 fill-current" />
              </Button>
            </div>
          )}

          {gameState === "playing" && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <div className="bg-valentine-blush rounded-full px-4 py-2 font-body font-semibold text-primary">
                  Score: {score}
                </div>
                <div className="bg-valentine-blush rounded-full px-4 py-2 font-body font-semibold text-accent flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {timeLeft}s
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
                        className="absolute cursor-pointer transition-transform hover:scale-125 select-none focus:outline-none"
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
                        <Heart className="w-8 h-8 text-primary fill-current" />
                      </button>
                    )
                )}
                {hearts.map(
                  (h) =>
                    h.popped && (
                      <span
                        key={`pop-${h.id}`}
                        className="absolute pointer-events-none"
                        style={{
                          left: `${h.x}%`,
                          top: `${h.y}%`,
                          animation: "pop 0.4s ease-out forwards",
                        }}
                      >
                        <Sparkles className="w-8 h-8 text-accent" />
                      </span>
                    )
                )}
              </div>
            </div>
          )}

          {gameState === "ended" && (
            <div className="text-center" style={{ animation: "fade-in-up 0.5s ease-out" }}>
              <div className="mb-4 flex justify-center" style={{ animation: "pulse-heart 1s ease-in-out infinite" }}>
                {getEndMessage().icon}
              </div>
              <p className="font-display text-xl sm:text-2xl text-primary font-semibold mb-2">
                {getEndMessage().text}
              </p>
              <p className="text-lg text-muted-foreground mb-6 font-body">
                You caught <span className="font-bold text-primary">{score}</span> hearts!
              </p>
              <Button onClick={startGame} className="rounded-full px-8 py-5 bg-primary text-primary-foreground flex items-center gap-2 mx-auto">
                <RotateCcw className="w-4 h-4" /> Play Again
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default CatchMyLoveGame;
