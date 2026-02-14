import { useState, useEffect, useCallback } from "react";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";

const SHAYARIS = [
  "Tere bina zindagi se koi shikwa toh nahi,\nteri aankhon mein hi meri duniya basi hai.",
  "Mohabbat bhi zaroori thi nibhana bhi zaroori tha,\nmagar tere bina jeena sikhna bhi zaroori tha.",
  "Dil mein teri yaadein hain, hothon pe tera naam hai,\njab se tune mujhe chaha hai, har din mera ek jashna hai.",
  "Kuch toh baat hai tujhme jo sabse alag hai,\ntu meri zindagi ka sabse khoobsurat safar hai.",
  "Teri hansi mein chhupa hai mera jahan,\ntu muskura de toh khil jaaye har makaan.",
  "Ishq woh aag hai jo jalaye bina na jaane,\nteri ek nazar ne mujhe deewana bana diya.",
];

const ShayariSection = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const goTo = useCallback((next: number) => {
    setFade(false);
    setTimeout(() => {
      setIndex(next);
      setFade(true);
    }, 300);
  }, []);

  const next = () => goTo((index + 1) % SHAYARIS.length);
  const prev = () => goTo((index - 1 + SHAYARIS.length) % SHAYARIS.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [index]);

  return (
    <section className="py-24 px-4 flex justify-center">
      <div className="max-w-2xl w-full text-center">
        <h2 className="font-display text-4xl sm:text-5xl text-primary font-semibold mb-10 flex items-center justify-center gap-3">
          <Heart className="w-10 h-10 fill-current" /> Dil Ki Shayari
        </h2>
        <div className="relative bg-card rounded-3xl shadow-xl border border-primary/10 p-8 sm:p-12 min-h-[200px] flex items-center justify-center">
          <button
            onClick={prev}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <p
            className={`font-script text-2xl sm:text-3xl md:text-4xl text-foreground/85 leading-relaxed whitespace-pre-line transition-opacity duration-300 px-10 ${fade ? "opacity-100" : "opacity-0"}`}
          >
            {SHAYARIS[index]}
          </p>
          <button
            onClick={next}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        <div className="flex justify-center gap-2 mt-6">
          {SHAYARIS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === index ? "bg-primary scale-125" : "bg-primary/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShayariSection;
