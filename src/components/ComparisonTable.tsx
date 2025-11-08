import { Card } from "@/components/ui/card";
import { Check, X } from "lucide-react";

export const ComparisonTable = () => {
  const features = [
    { name: "Cushioning", stepwelly: true, others: false },
    { name: "Breathable", stepwelly: true, others: false },
    { name: "Instant Relief", stepwelly: true, others: false },
    { name: "Arch Support", stepwelly: true, others: false },
    { name: "Shock absorption", stepwelly: true, others: false },
    { name: "Bad Odor Removal", stepwelly: true, others: false },
    { name: "Costs $$$", stepwelly: false, others: true },
  ];

  return (
    <section className="py-16 bg-muted/50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            What Makes Stepwelly So <span className="text-orange-600">Special?</span>
          </h2>
          <p className="text-muted-foreground">
            We're dedicated to your comfort and satisfaction, we strive to make a real difference in your daily life.
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="grid grid-cols-3 gap-0">
            {/* Header */}
            <div className="p-4 border-b border-r"></div>
            <div className="p-4 border-b border-r bg-orange-600 text-white text-center font-bold">
              Stepwelly
            </div>
            <div className="p-4 border-b text-center font-bold">Others</div>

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
