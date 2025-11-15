import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Check, X } from "lucide-react";

export const ComparisonTable = () => {
  const { t } = useTranslation();
  
  const features = [
    { name: t("comparison.cushioning"), stepwelly: true, others: false },
    { name: t("comparison.breathable"), stepwelly: true, others: false },
    { name: t("comparison.instantRelief"), stepwelly: true, others: false },
    { name: t("comparison.archSupport"), stepwelly: true, others: false },
    { name: t("comparison.shockAbsorption"), stepwelly: true, others: false },
    { name: t("comparison.odorRemoval"), stepwelly: true, others: false },
    { name: t("comparison.expensive"), stepwelly: false, others: true },
  ];

  return (
    <section className="py-16 bg-muted/50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            {t("comparison.title")} <span className="text-orange-600">{t("comparison.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground">
            {t("comparison.subtitle")}
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="grid grid-cols-3 gap-0">
            {/* Header */}
            <div className="p-4 border-b border-r"></div>
            <div className="p-4 border-b border-r bg-orange-600 text-white text-center font-bold">
              {t("comparison.stepwelly")}
            </div>
            <div className="p-4 border-b text-center font-bold">{t("comparison.others")}</div>

            {/* Rows */}
            {features.map((feature, idx) => (
              <div key={idx} className="contents">
                <div className="p-4 border-b border-r font-medium">
                  {feature.name}
                </div>
                <div className="p-4 border-b border-r bg-orange-50 dark:bg-orange-950/20 flex items-center justify-center">
                  {feature.stepwelly ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <X className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className="p-4 border-b flex items-center justify-center">
                  {feature.others ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <X className="w-5 h-5 text-red-600" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};
