import { useState, useEffect } from "react";

export const BlackFridayCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set Black Friday date (last Friday of November 2025)
    const blackFriday = new Date("2025-11-28T23:59:59");

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = blackFriday.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center justify-center gap-2">
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="text-white font-bold">:</span>
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-white font-bold">:</span>
      <TimeUnit value={timeLeft.minutes} label="Min" />
      <span className="text-white font-bold">:</span>
      <TimeUnit value={timeLeft.seconds} label="Sec" />
    </div>
  );
};

const TimeUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="bg-white/20 backdrop-blur-sm rounded px-2 py-1 min-w-[35px]">
      <span className="text-white font-bold text-sm">
        {value.toString().padStart(2, '0')}
      </span>
    </div>
    <span className="text-white/80 text-[10px] mt-0.5 font-medium">{label}</span>
  </div>
);
