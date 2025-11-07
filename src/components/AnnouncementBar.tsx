import { useEffect, useState } from "react";

const announcements = [
  "🔥 SAVE UP TO 75%",
  "🖤 EARLY BLACK FRIDAY SALE",
  "💥 OUR BIGGEST SALE EVER",
  "⌛ OFFER ENDS SOON",
  "🎁 FREE E-BOOK"
];

export const AnnouncementBar = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-foreground text-background py-2 text-center text-sm font-medium overflow-hidden">
      <div className="animate-fade-in">
        {announcements[currentIndex]}
      </div>
    </div>
  );
};
