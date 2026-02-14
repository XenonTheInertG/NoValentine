import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Lock, Heart } from "lucide-react";

const SECRET_PASSWORD = "iloveyou";

const SecretMessageSection = () => {
  const [password, setPassword] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [wrong, setWrong] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase().replace(/\s/g, "") === SECRET_PASSWORD) {
      setRevealed(true);
      setWrong(false);
    } else {
      setWrong(true);
    }
  };

  return (
    <section className="py-24 px-4 flex justify-center">
      <Card className="max-w-md w-full bg-card shadow-xl border-primary/10 relative overflow-hidden">
        <CardContent className="p-8 sm:p-12 text-center">
          <h2 className="font-display text-4xl sm:text-5xl text-primary font-semibold mb-2 flex items-center justify-center gap-2">
            <Lock className="w-9 h-9" /> Secret Message
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground font-body mb-6">
            Enter the magic words to unlock my heart…
          </p>
          <p className="text-sm text-muted-foreground/60 font-body mb-4 italic">
            Hint: Three words, no spaces, all lowercase
          </p>

          {!revealed ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="password"
                placeholder="Type the magic words…"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setWrong(false);
                }}
                className="text-center rounded-full border-primary/20 focus:border-primary"
              />
              {wrong && (
                <p className="text-accent text-sm font-body">
                  Nope! Try again
                </p>
              )}
              <Button type="submit" className="rounded-full px-8 bg-primary text-primary-foreground w-full flex items-center justify-center gap-2">
                Unlock <Heart className="w-4 h-4 fill-current" />
              </Button>
            </form>
          ) : (
            <div
              className="rounded-2xl p-6"
              style={{
                animation: "fade-in-up 0.6s ease-out, glow-pulse 2s ease-in-out infinite",
                background: "hsl(var(--valentine-pink-light))",
              }}
            >
              <Heart className="w-10 h-10 text-primary fill-current mx-auto mb-4" />
              <p className="font-script text-xl sm:text-2xl text-primary font-semibold leading-relaxed">
                You are the most beautiful thing that has ever happened to me. 
                Every heartbeat whispers your name, and every star in the sky 
                reminds me of the sparkle in your eyes.
              </p>
              <p className="mt-4 text-muted-foreground font-body text-sm">
                — Yours, forever and always
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default SecretMessageSection;
