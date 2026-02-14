import { useState, useEffect, useCallback } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Heart, PartyPopper } from "lucide-react";

const INTRO_LINES = [
  "Every single day, I realize how lucky I am...",
  "Amongst all the stars in the universe...",
  "Somehow, I found you.",
  "And now I have just one question...",
];

const NO_PHRASES = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "You might regret this!",
  "Give it another thought!",
  "Are you certain?",
  "You're breaking my heart!",
  "Please reconsider...",
  "I'll be sad forever 💔",
  "You're making a mistake!",
  "Think about us...",
  "No takebacks after this!",
  "Fine... just kidding, try again!",
];

const LOVE_QUOTES = [
  "You are my today and all of my tomorrows.",
  "In all the world, there is no heart for me like yours.",
  "I love you not because of who you are, but because of who I am when I am with you.",
  "Every love story is beautiful, but ours is my favorite.",
];

const HeroSection = () => {
  const [phase, setPhase] = useState<"intro" | "question" | "yes">("intro");
  const [introIndex, setIntroIndex] = useState(0);
  const [lineVisible, setLineVisible] = useState(true);
  const [noCount, setNoCount] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Cinematic intro sequence
  useEffect(() => {
    if (phase !== "intro") return;
    if (introIndex >= INTRO_LINES.length) {
      setPhase("question");
      return;
    }

    setLineVisible(true);
    const fadeOutTimer = setTimeout(() => setLineVisible(false), 2200);
    const nextTimer = setTimeout(() => setIntroIndex((i) => i + 1), 3000);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(nextTimer);
    };
  }, [phase, introIndex]);

  // Rotate quotes after yes
  useEffect(() => {
    if (phase !== "yes") return;
    const interval = setInterval(() => {
      setQuoteIndex((i) => (i + 1) % LOVE_QUOTES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [phase]);

  const handleYes = useCallback(() => {
    setPhase("yes");
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
    setTimeout(() => confetti({ particleCount: 100, spread: 140, origin: { y: 0.4 } }), 400);
    setTimeout(() => confetti({ particleCount: 80, spread: 160, origin: { y: 0.5 } }), 800);
  }, []);

  const handleNo = useCallback(() => {
    setNoCount((c) => c + 1);
  }, []);

  const yesScale = 1 + noCount * 0.15;
  const noText = NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)] || NO_PHRASES[NO_PHRASES.length - 1];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 z-10">
      {/* Intro phase */}
      {phase === "intro" && (
        <p
          className="text-2xl sm:text-3xl md:text-4xl text-foreground/90 font-body text-center max-w-2xl transition-all duration-700"
          style={{
            opacity: lineVisible ? 1 : 0,
            transform: lineVisible ? "translateY(0)" : "translateY(-20px)",
          }}
        >
          {INTRO_LINES[introIndex] || ""}
        </p>
      )}

      {/* Question phase */}
      {phase === "question" && (
        <div className="text-center max-w-3xl mx-auto" style={{ animation: "fade-in-up 1s ease-out" }}>
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-foreground mb-6 leading-tight">
            Will You Be My{" "}
            <span className="text-gradient-valentine">Valentine?</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-12 font-body">
            I've been wanting to ask you this...
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleYes}
              className="rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:brightness-110 flex items-center gap-2"
              style={{
                fontSize: `${Math.min(1.25 + noCount * 0.2, 3)}rem`,
                padding: `${0.75 + noCount * 0.1}rem ${2 + noCount * 0.3}rem`,
                transition: "all 0.3s ease",
              }}
            >
              Yes <Heart className="fill-current" style={{ width: `${1.25 + noCount * 0.15}rem`, height: `${1.25 + noCount * 0.15}rem` }} />
            </Button>
            <Button
              onClick={handleNo}
              variant="outline"
              className="rounded-full border-muted-foreground/30 text-muted-foreground hover:text-foreground px-8 py-5 text-lg transition-all"
            >
              {noText}
            </Button>
          </div>

          {noCount > 0 && (
            <p className="mt-6 text-muted-foreground/60 text-sm font-body animate-fade-in">
              You've said no {noCount} {noCount === 1 ? "time" : "times"}... but the Yes button keeps growing 😏
            </p>
          )}
        </div>
      )}

      {/* Yes phase */}
      {phase === "yes" && (
        <div className="text-center" style={{ animation: "fade-in-up 0.6s ease-out" }}>
          <div className="mb-8 flex justify-center" style={{ animation: "pulse-heart 1.2s ease-in-out infinite" }}>
            <Heart className="w-24 h-24 sm:w-32 sm:h-32 text-primary fill-current" />
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display text-foreground font-bold mb-4 flex items-center justify-center gap-3 flex-wrap">
            You made my day! <PartyPopper className="w-10 h-10 sm:w-12 sm:h-12" />
          </h2>
          <p className="text-xl sm:text-2xl text-primary font-display mb-8">
            I love you ❤️
          </p>
          <p
            key={quoteIndex}
            className="text-lg sm:text-xl text-muted-foreground font-body italic max-w-lg mx-auto transition-opacity duration-700"
            style={{ animation: "fade-in-up 0.6s ease-out" }}
          >
            "{LOVE_QUOTES[quoteIndex]}"
          </p>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
