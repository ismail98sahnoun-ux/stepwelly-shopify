import { Card } from "@/components/ui/card";

export const WalkPainFree = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold">
              Walk <span className="text-orange-600">Pain-Free</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Meet Stepwelly Insoles - the ultimate comfort for your feet. Rediscover the joy of standing, 
              walking, and living without foot pain.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                <span>Instant relief from heel and arch pain</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                <span>Ergonomic design for all-day comfort</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                <span>Works with any type of footwear</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <Card className="overflow-hidden bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 border-none">
              <img
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=600&fit=crop"
                alt="Comfortable feet with insoles"
                className="w-full h-[400px] object-cover"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
