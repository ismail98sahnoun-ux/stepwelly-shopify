import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const StepwellyDifference = () => {
  const benefits = [
    {
      icon: "⭐",
      title: "Improve Posture",
      description: "Proper arch support promotes better spine alignment.",
    },
    {
      icon: "⚡",
      title: "Boost Performance",
      description: "Adds a spring to each step, making walking and running easier.",
    },
    {
      icon: "📏",
      title: "Size Adjustable",
      description: "Simply cut along the dotted line with scissors.",
    },
    {
      icon: "🧼",
      title: "Easily Washable",
      description: "Simply hand wash with soap and water.",
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-orange-600 hover:bg-orange-700">SALE</Badge>
          <h2 className="text-4xl font-bold mb-4">
            The Stepwelly <span className="text-orange-600">Difference</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the transformation for yourself and step into a brighter, pain-free future today.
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
