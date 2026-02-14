import { useState } from "react";
import confetti from "canvas-confetti";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles, RotateCcw } from "lucide-react";

const QUESTIONS = [
  {
    q: "What's your ideal date?",
    options: ["Candlelight dinner", "Movie night at home", "Stargazing", "Adventure trip"],
  },
  {
    q: "Pick a love language",
    options: ["Words of affirmation", "Quality time", "Physical touch", "Gifts"],
  },
  {
    q: "Favorite romantic movie genre?",
    options: ["Classic romance", "Romantic comedy", "Drama", "Animated love story"],
  },
  {
    q: "Your go-to love song vibe?",
    options: ["Slow & soulful", "Upbeat & fun", "Bollywood romantic", "Indie acoustic"],
  },
  {
    q: "What matters most in love?",
    options: ["Trust", "Humor", "Passion", "Understanding"],
  },
];

const CompatibilityQuiz = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (optIndex: number) => {
    const newAnswers = [...answers, optIndex];
    setAnswers(newAnswers);
    if (current + 1 >= QUESTIONS.length) {
      const s = 65 + Math.floor(Math.random() * 30) + newAnswers.reduce((a, b) => a + b, 0);
      const finalScore = Math.min(s, 99);
      setScore(finalScore);
      setDone(true);
      if (finalScore > 80) {
        confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } });
      }
    } else {
      setCurrent(current + 1);
    }
  };

  const reset = () => {
    setCurrent(0);
    setAnswers([]);
    setDone(false);
    setScore(0);
  };

  return (
    <section className="py-24 px-4 flex justify-center">
      <Card className="max-w-lg w-full bg-card shadow-xl border-primary/10">
        <CardContent className="p-8 sm:p-10">
          <h2 className="font-display text-4xl sm:text-5xl text-primary font-semibold text-center mb-8 flex items-center justify-center gap-3">
            <Sparkles className="w-10 h-10" /> Love Quiz
          </h2>

          {!done ? (
            <div style={{ animation: "fade-in-up 0.4s ease-out" }} key={current}>
              <p className="text-sm text-muted-foreground font-body mb-2 text-center">
                Question {current + 1} of {QUESTIONS.length}
              </p>
              <p className="text-xl sm:text-2xl font-display text-center text-foreground mb-6">
                {QUESTIONS[current].q}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUESTIONS[current].options.map((opt, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    onClick={() => handleAnswer(i)}
                    className="py-5 text-base sm:text-lg border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    {opt}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center" style={{ animation: "fade-in-up 0.5s ease-out" }}>
              <div style={{ animation: "pulse-heart 1.2s ease-in-out infinite" }} className="mb-4 flex justify-center">
                <Heart className="w-20 h-20 text-primary fill-current" />
              </div>
              <p className="font-display text-5xl sm:text-6xl text-primary font-bold mb-2">{score}%</p>
              <p className="text-xl sm:text-2xl text-muted-foreground font-body mb-2">Compatible!</p>
              <p className="text-base text-muted-foreground/70 font-body mb-6">
                {score > 80 ? "You two are made for each other!" : "Love is a beautiful journey together."}
              </p>
              <Button onClick={reset} className="rounded-full px-8 py-5 bg-primary text-primary-foreground flex items-center gap-2 mx-auto">
                <RotateCcw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default CompatibilityQuiz;
