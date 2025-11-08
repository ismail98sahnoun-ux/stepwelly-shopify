import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const ExpertRecommendation = () => {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            See Why <span className="text-orange-600">Experts Recommend</span> Stepwelly
          </h2>
        </div>

        <Card className="relative overflow-hidden">
          <div className="grid md:grid-cols-5 gap-0">
            <div className="md:col-span-2 bg-muted p-0">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop"
                alt="Dr. Thomas Schneider - Podiatrist"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-3 p-8 flex flex-col justify-center">
              <Badge className="w-fit mb-4 bg-orange-600 hover:bg-orange-700">
                Targeted Relief
              </Badge>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                As a podiatrist with years of experience treating patients with foot conditions 
                like flat feet, and plantar fasciitis, I cannot recommend Stepwelly enough. The 
                unique design provides targeted relief to the arches, helping to distribute 
                pressure evenly and reduce strain on the plantar fascia. With regular use, 
                patients notice a significant improvement in symptoms. I confidently endorse 
                Stepwelly as an essential addition to your footwear.
              </p>
              <div className="border-t pt-4">
                <p className="font-bold">Dr. Thomas Schneider</p>
                <p className="text-sm text-muted-foreground">Podiatrist</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-4 right-4 w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
            #1
          </div>
        </Card>
      </div>
    </section>
  );
};
