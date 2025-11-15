import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import useCaseAthletic from "@/assets/use-case-athletic.png";
import useCaseProfessional from "@/assets/use-case-professional.png";
import useCaseHealthcare from "@/assets/use-case-healthcare.png";
import useCaseDaily from "@/assets/use-case-daily.png";
import useCaseWarehouse from "@/assets/use-case-warehouse.png";

export const UseCases = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const useCases = [
    {
      title: t("useCases.athletic"),
      description: t("useCases.athleticDesc"),
      image: useCaseAthletic
    },
    {
      title: t("useCases.professional"),
      description: t("useCases.professionalDesc"),
      image: useCaseProfessional
    },
    {
      title: t("useCases.healthcare"),
      description: t("useCases.healthcareDesc"),
      image: useCaseHealthcare
    },
    {
      title: t("useCases.daily"),
      description: t("useCases.dailyDesc"),
      image: useCaseDaily
    },
    {
      title: t("useCases.warehouse"),
      description: t("useCases.warehouseDesc"),
      image: useCaseWarehouse
    }
  ];

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % useCases.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + useCases.length) % useCases.length);
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("useCases.title")} <span className="text-primary">{t("useCases.titleHighlight")}</span>
          </h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div 
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {useCases.map((useCase, index) => (
                <div key={index} className="min-w-full relative group">
                  <div className="relative h-[700px] md:h-[900px] overflow-hidden bg-muted/20">
                    <img
                      src={useCase.image}
                      alt={useCase.title}
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-500 group-hover:from-black/70" />
                    <div className="absolute bottom-8 left-8 right-8 text-white transform transition-all duration-500 group-hover:translate-y-[-8px]">
                      <h3 className="text-3xl md:text-4xl font-bold mb-3 animate-fade-in">{useCase.title}</h3>
                      <p className="text-lg opacity-90 max-w-xl animate-fade-in">{useCase.description}</p>
                      <div className="mt-4 w-16 h-1 bg-primary rounded-full transition-all duration-500 group-hover:w-24"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-lg z-10"
            onClick={prev}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-lg z-10"
            onClick={next}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          <div className="flex justify-center gap-2 mt-6">
            {useCases.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`rounded-full transition-all duration-300 hover:scale-110 ${
                  index === currentIndex 
                    ? "bg-primary w-8 h-2 shadow-lg" 
                    : "bg-muted-foreground/30 w-2 h-2 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
