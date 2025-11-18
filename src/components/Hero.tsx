import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FreeEbookBadge } from "@/components/FreeEbookBadge";
import heroInsole from "@/assets/hero-insole.png";

export const Hero = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <section
      className="relative min-h-[600px] flex items-center justify-center overflow-hidden"
      style={{
        background: "var(--gradient-hero)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="text-primary-foreground space-y-4 md:space-y-6 z-10 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-1 text-sm flex-wrap">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current flex-shrink-0" />
            ))}
            <span className="ml-2 break-words">{t("hero.rating")}</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight break-words hyphens-auto">{t("hero.title")}</h1>

          <p className="text-lg md:text-xl opacity-90 break-words">{t("hero.subtitle1")}</p>
          <p className="text-lg md:text-xl opacity-90 break-words">{t("hero.subtitle2")}</p>

          <div className="flex justify-center md:justify-start">
            <Button
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold text-base md:text-lg px-6 md:px-8 w-full md:w-auto"
              onClick={() => navigate("/product/massage-insole")}
            >
              {t("hero.cta")}
            </Button>
          </div>
        </div>

        <div className="relative">
          <FreeEbookBadge />
          <div className="relative z-10">
            <img
              src={heroInsole}
              alt="Massage Insole"
              className="w-full mx-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => navigate("/product/massage-insole")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
