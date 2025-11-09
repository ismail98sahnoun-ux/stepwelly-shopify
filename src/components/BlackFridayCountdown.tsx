import { useState, useEffect } from "react";

export const BlackFridayCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 1,
    minutes: 36,
    seconds: 0
  });

  useEffect(() => {
    // Set countdown to 1 hour 36 minutes from now
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 1);
    endTime.setMinutes(endTime.getMinutes() + 36);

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
    <div className="flex items-center justify-center gap-2">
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

