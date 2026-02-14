import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Mail, RotateCcw } from "lucide-react";

const LETTER = `My Dearest,

From the moment you walked into my life, everything changed. The colors got brighter, the music got sweeter, and my heart found its rhythm.

You are my favorite notification, my best good morning, and the reason I smile at my phone like a fool.

Every moment with you feels like a beautiful dream I never want to wake up from.

Forever & Always,
Your Valentine`;

const LoveLetterSection = () => {
  const [displayed, setDisplayed] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const indexRef = useRef(0);

  const startTyping = useCallback(() => {
    setDisplayed("");
    indexRef.current = 0;
    setIsTyping(true);
    setHasStarted(true);
  }, []);

  useEffect(() => {
    if (!isTyping) return;
    if (indexRef.current >= LETTER.length) {
      setIsTyping(false);
      return;
    }
    const timeout = setTimeout(() => {
      indexRef.current++;
      setDisplayed(LETTER.slice(0, indexRef.current));
    }, 30);
    return () => clearTimeout(timeout);
  }, [isTyping, displayed]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) startTyping();
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted, startTyping]);

  return (
    <section ref={sectionRef} className="py-24 px-4 flex justify-center">
      <Card className="max-w-xl w-full bg-card shadow-xl border-primary/10">
        <CardContent className="p-8 sm:p-12">
          <div className="flex items-center gap-2 mb-6">
            <Heart className="w-9 h-9 text-primary fill-current" style={{ animation: "pulse-heart 1.5s ease-in-out infinite" }} />
            <h2 className="font-display text-4xl sm:text-5xl text-primary font-semibold">
              A Letter For You
            </h2>
          </div>
          <div className="font-script text-xl sm:text-2xl md:text-3xl text-foreground/80 leading-relaxed whitespace-pre-line min-h-[280px]">
            {displayed}
            {isTyping && (
              <span
                className="inline-block w-0.5 h-5 bg-primary ml-0.5 align-middle"
                style={{ animation: "typewriter-cursor 0.8s step-end infinite" }}
              />
            )}
          </div>
          {!isTyping && hasStarted && (
            <Button
              variant="ghost"
              onClick={startTyping}
              className="mt-6 text-primary hover:text-primary/80 flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Replay
            </Button>
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default LoveLetterSection;
