import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Gift, BookOpen, Footprints, Heart, Award } from "lucide-react";

export const EbookSection = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Footprints className="w-8 h-8 text-primary" />,
      title: t("ebook.section.feature1.title"),
      description: t("ebook.section.feature1.desc"),
    },
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: t("ebook.section.feature2.title"),
      description: t("ebook.section.feature2.desc"),
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: t("ebook.section.feature3.title"),
      description: t("ebook.section.feature3.desc"),
    },
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: t("ebook.section.feature4.title"),
      description: t("ebook.section.feature4.desc"),
    },
  ];

  return (
    <section id="ebook-section" className="bg-gradient-to-br from-accent/20 via-background to-primary/10 py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 bg-accent/30 px-4 md:px-6 py-3 rounded-full mb-6 flex-wrap">
            <Gift className="w-6 md:w-8 h-6 md:h-8 text-accent-foreground flex-shrink-0" />
            <span className="text-lg md:text-2xl font-bold text-accent-foreground text-center break-words">
              {t("ebook.badge")}
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 px-4 break-words hyphens-auto">
            {t("ebook.section.title")}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-3xl mx-auto px-4 break-words">
            {t("ebook.section.subtitle")}
          </p>
          <p className="text-sm md:text-base text-primary/80 font-medium mt-3 px-4">
            {t("ebook.section.language")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm text-center"
            >
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-lg md:text-xl font-bold mb-2 break-words hyphens-auto">{feature.title}</h3>
              <p className="text-sm md:text-base text-muted-foreground break-words">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-r from-primary/10 to-accent/10 p-6 md:p-8 rounded-2xl border border-primary/20">
          <BookOpen className="w-12 md:w-16 h-12 md:h-16 text-primary mx-auto mb-4" />
          <p className="text-base md:text-lg font-semibold mb-2 px-4 break-words">
            📚 {t("ebook.badge")} - {t("ebook.with")}
          </p>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto px-4 break-words">
            {t("ebook.section.subtitle")}
          </p>
        </div>
      </div>
    </section>
  );
};
