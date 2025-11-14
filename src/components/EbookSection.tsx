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
          <div className="inline-flex items-center gap-3 bg-accent/30 px-6 py-3 rounded-full mb-6">
            <Gift className="w-8 h-8 text-accent-foreground" />
            <span className="text-2xl font-bold text-accent-foreground">
              {t("ebook.badge")}
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("ebook.section.title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            {t("ebook.section.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-2xl border border-primary/20">
          <BookOpen className="w-16 h-16 text-primary mx-auto mb-4" />
          <p className="text-lg font-semibold mb-2">
            📚 {t("ebook.badge")} - {t("ebook.with")}
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("ebook.section.subtitle")}
          </p>
        </div>
      </div>
    </section>
  );
};
