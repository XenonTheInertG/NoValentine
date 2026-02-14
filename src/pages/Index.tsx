import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import ShayariSection from "@/components/ShayariSection";
import CatchMyLoveGame from "@/components/CatchMyLoveGame";
import LoveMeterSection from "@/components/LoveMeterSection";
import LoveQuotesSection from "@/components/LoveQuotesSection";
import CompatibilityQuiz from "@/components/CompatibilityQuiz";
import SecretMessageSection from "@/components/SecretMessageSection";
import MusicToggle from "@/components/MusicToggle";
import { Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-valentine-cream heart-pattern-bg overflow-x-hidden scroll-smooth">
      <FloatingHearts />
      <main className="relative z-10">
        <HeroSection />
        <CountdownSection />
        <LoveLetterSection />
        <ShayariSection />
        <CatchMyLoveGame />
        <LoveMeterSection />
        <LoveQuotesSection />
        <CompatibilityQuiz />
        <SecretMessageSection />
        <footer className="py-12 text-center text-muted-foreground font-body text-lg flex items-center justify-center gap-2">
          Made with <Heart className="w-5 h-5 text-primary fill-current" /> just for you
        </footer>
      </main>
      <MusicToggle />
    </div>
  );
};

export default Index;
