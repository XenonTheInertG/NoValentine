import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import CatchMyLoveGame from "@/components/CatchMyLoveGame";
import LoveMeterSection from "@/components/LoveMeterSection";
import SecretMessageSection from "@/components/SecretMessageSection";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-valentine-cream overflow-x-hidden scroll-smooth">
      <FloatingHearts />
      <main className="relative z-10">
        <HeroSection />
        <LoveLetterSection />
        <CatchMyLoveGame />
        <LoveMeterSection />
        <SecretMessageSection />
        <footer className="py-12 text-center text-muted-foreground font-body text-sm">
          Made with 💖 just for you
        </footer>
      </main>
    </div>
  );
};

export default Index;
