import { useTranslation } from "react-i18next";
import { Star, Zap, Ruler, Droplets } from "lucide-react";

export const BeforeAfter = () => {
  const { t } = useTranslation();
  
  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("beforeAfter.title")} <span className="text-primary">{t("beforeAfter.titleHighlight")}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("beforeAfter.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-card p-8 rounded-lg border">
            <div className="inline-block bg-destructive text-destructive-foreground px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Before
            </div>
            <div className="space-y-3 text-muted-foreground">
              <p>❌ Chronic foot pain and discomfort</p>
              <p>❌ Poor posture and alignment</p>
              <p>❌ Limited mobility and flexibility</p>
              <p>❌ Difficulty with daily activities</p>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg border border-primary">
            <div className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold mb-4">
              After
            </div>
            <div className="space-y-3 text-foreground">
              <p>✅ Relief from foot pain</p>
              <p>✅ Improved posture and spine alignment</p>
              <p>✅ Enhanced mobility and comfort</p>
              <p>✅ Active, pain-free lifestyle</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center space-y-3">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Star className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold">{t("difference.posture.title")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("difference.posture.desc")}
            </p>
          </div>

          <div className="text-center space-y-3">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold">{t("difference.performance.title")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("difference.performance.desc")}
            </p>
          </div>

          <div className="text-center space-y-3">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Ruler className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold">{t("difference.adjustable.title")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("difference.adjustable.desc")}
            </p>
          </div>

          <div className="text-center space-y-3">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Droplets className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold">{t("difference.washable.title")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("difference.washable.desc")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
