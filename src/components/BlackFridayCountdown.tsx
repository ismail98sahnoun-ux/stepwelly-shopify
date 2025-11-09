import { useState, useEffect } from "react";

export const BlackFridayCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 35,
    seconds: 0
  });

  useEffect(() => {
    // Set countdown to 12 hours 35 minutes from now
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 12);
    endTime.setMinutes(endTime.getMinutes() + 35);

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = endTime.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor(difference / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center justify-center gap-4">
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-white font-bold text-3xl">:</span>
      <TimeUnit value={timeLeft.minutes} label="Min" />
      <span className="text-white font-bold text-3xl">:</span>
      <TimeUnit value={timeLeft.seconds} label="Sec" />
    </div>
  );
};

const TimeUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 min-w-[65px]">
      <span className="text-white font-bold text-3xl">
        {value.toString().padStart(2, '0')}
      </span>
    </div>
    <span className="text-white/90 text-sm mt-1.5 font-semibold uppercase">{label}</span>
  </div>
);

