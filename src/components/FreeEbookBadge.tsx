import { useTranslation } from "react-i18next";
import { Gift, ArrowDown } from "lucide-react";

export const FreeEbookBadge = () => {
  const { t } = useTranslation();
  
  const scrollToEbook = () => {
    const ebookSection = document.getElementById("ebook-section");
    if (ebookSection) {
      ebookSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  
  return (
    <div 
      onClick={scrollToEbook}
      className="absolute top-4 right-4 z-20 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-bold cursor-pointer hover:scale-110 transition-all duration-300 animate-pulse border-2 border-accent-foreground/20"
    >
      <Gift className="w-6 h-6" />
      <div className="flex flex-col leading-tight">
        <span className="text-base">{t("ebook.badge")}</span>
        <span className="text-xs opacity-90 flex items-center gap-1">
          {t("ebook.clickHere")} <ArrowDown className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
};
