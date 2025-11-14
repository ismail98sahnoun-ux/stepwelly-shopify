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
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-primary-foreground space-y-6 z-10">
          <div className="flex items-center gap-1 text-sm">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="ml-2">{t("hero.rating")}</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">{t("hero.title")}</h1>

          <p className="text-xl opacity-90">{t("hero.subtitle1")}</p>
          <p className="text-xl opacity-90">{t("hero.subtitle2")}</p>

          <Button
            size="lg"
            variant="secondary"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold text-lg px-8"
            onClick={() => navigate("/product/massage-insole")}
          >
            {t("hero.cta")}
          </Button>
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
