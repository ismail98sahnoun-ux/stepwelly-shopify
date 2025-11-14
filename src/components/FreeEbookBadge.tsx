import { useTranslation } from "react-i18next";
import { Gift } from "lucide-react";

export const FreeEbookBadge = () => {
  const { t } = useTranslation();
  
  return (
    <div className="absolute top-4 right-4 z-20 bg-accent text-accent-foreground px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 font-bold animate-pulse">
      <Gift className="w-5 h-5" />
      <div className="flex flex-col leading-tight">
        <span className="text-sm">{t("ebook.badge")}</span>
        <span className="text-xs opacity-90">{t("ebook.with")}</span>
      </div>
    </div>
  );
};
