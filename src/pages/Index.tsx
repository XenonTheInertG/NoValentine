import StarfieldBackground from "@/components/StarfieldBackground";
import HeroSection from "@/components/HeroSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import MusicToggle from "@/components/MusicToggle";
import { Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden scroll-smooth">
      <StarfieldBackground />
      <main className="relative z-10">
        <HeroSection />
        <LoveLetterSection />
        <footer className="py-12 text-center text-muted-foreground font-body text-sm flex items-center justify-center gap-2">
          Made with <Heart className="w-4 h-4 text-primary fill-current" /> just for you
        </footer>
      </main>
      <MusicToggle />
    </div>
  );
};

export default Index;
