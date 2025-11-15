import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const StepwellyDifference = () => {
  const { t } = useTranslation();
  
  const benefits = [
    {
      icon: "⭐",
      title: t("difference.posture.title"),
      description: t("difference.posture.desc"),
    },
    {
      icon: "⚡",
      title: t("difference.performance.title"),
      description: t("difference.performance.desc"),
    },
    {
      icon: "📏",
      title: t("difference.adjustable.title"),
      description: t("difference.adjustable.desc"),
    },
    {
      icon: "🧼",
      title: t("difference.washable.title"),
      description: t("difference.washable.desc"),
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-orange-600 hover:bg-orange-700">{t("difference.badge")}</Badge>
          <h2 className="text-4xl font-bold mb-4">
            {t("difference.title")} <span className="text-orange-600">{t("difference.titleHighlight")}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("difference.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => (
            <Card key={idx} className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
