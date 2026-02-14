import { useState, useEffect, useCallback } from "react";
import { Heart, Quote } from "lucide-react";

const QUOTES = [
  { text: "I have found the one whom my soul loves.", author: "Song of Solomon" },
  { text: "Whatever our souls are made of, his and mine are the same.", author: "Emily Brontë" },
  { text: "In all the world, there is no heart for me like yours.", author: "Maya Angelou" },
  { text: "I love you not because of who you are, but because of who I am when I am with you.", author: "Roy Croft" },
  { text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss" },
  { text: "To love and be loved is to feel the sun from both sides.", author: "David Viscott" },
  { text: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle" },
];

const LoveQuotesSection = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const next = useCallback(() => {
    setFade(false);
    setTimeout(() => {
      setIndex((i) => (i + 1) % QUOTES.length);
      setFade(true);
    }, 400);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-24 px-4 flex justify-center">
      <div className="max-w-2xl w-full text-center">
        <h2 className="font-display text-4xl sm:text-5xl text-primary font-semibold mb-10 flex items-center justify-center gap-3">
          <Heart className="w-10 h-10 fill-current" /> Words of Love
        </h2>
        <div className="bg-card rounded-3xl shadow-xl border border-primary/10 p-8 sm:p-12 min-h-[180px] flex flex-col items-center justify-center">
          <Quote className="w-8 h-8 text-primary/40 mb-4" />
          <p
            className={`font-script text-2xl sm:text-3xl text-foreground/80 leading-relaxed transition-opacity duration-400 ${fade ? "opacity-100" : "opacity-0"}`}
          >
            "{QUOTES[index].text}"
          </p>
          <p
            className={`text-base sm:text-lg text-muted-foreground font-body mt-4 transition-opacity duration-400 ${fade ? "opacity-100" : "opacity-0"}`}
          >
            — {QUOTES[index].author}
          </p>
        </div>
      </div>
    </section>
  );
};

export default LoveQuotesSection;
