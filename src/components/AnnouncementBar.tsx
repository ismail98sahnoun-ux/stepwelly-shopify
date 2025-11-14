import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const announcementKeys = [
  "announcement.save",
  "announcement.blackfriday",
  "announcement.biggest",
  "announcement.ends",
  "announcement.ebook"
];

export const AnnouncementBar = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcementKeys.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-foreground text-background py-2 text-center text-sm font-medium overflow-hidden">
      <div className="animate-fade-in">
        {t(announcementKeys[currentIndex])}
      </div>
    </div>
  );
};
