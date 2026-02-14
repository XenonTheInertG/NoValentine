import { useState, useEffect } from "react";
import { Heart, Clock } from "lucide-react";

const getNextValentines = () => {
  const now = new Date();
  const year = now.getMonth() >= 1 && now.getDate() > 14 ? now.getFullYear() + 1 : now.getFullYear();
  return new Date(year, 1, 14);
};

const isValentinesDay = () => {
  const now = new Date();
  return now.getMonth() === 1 && now.getDate() === 14;
};

const CountdownSection = () => {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isToday, setIsToday] = useState(false);

  useEffect(() => {
    const tick = () => {
      if (isValentinesDay()) {
        setIsToday(true);
        return;
      }
      const diff = getNextValentines().getTime() - Date.now();
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="py-20 px-4 flex justify-center">
      <div className="text-center max-w-2xl w-full">
        <h2 className="font-display text-4xl sm:text-5xl text-primary font-semibold mb-8 flex items-center justify-center gap-3">
          <Clock className="w-10 h-10" />
          {isToday ? "Happy Valentine's Day!" : "Countdown to Love"}
        </h2>
        {isToday ? (
          <div style={{ animation: "pulse-heart 1.5s ease-in-out infinite" }}>
            <Heart className="w-24 h-24 sm:w-32 sm:h-32 text-primary fill-current mx-auto" />
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-3 sm:gap-6">
            {units.map((u) => (
              <div key={u.label} className="bg-card rounded-2xl shadow-lg border border-primary/10 p-4 sm:p-6">
                <p className="font-display text-4xl sm:text-5xl md:text-6xl text-primary font-bold">
                  {String(u.value).padStart(2, "0")}
                </p>
                <p className="text-sm sm:text-base text-muted-foreground font-body mt-1">{u.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CountdownSection;
