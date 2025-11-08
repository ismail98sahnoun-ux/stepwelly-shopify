import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const SaleCTA = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-secondary p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground">Don't Miss Our Biggest Sale!</h2>
            <p className="text-lg text-primary-foreground/90">
              Experience ultimate foot comfort with up to 75% off our premium products. Limited time offer - treat your
              feet to the comfort they deserve.
            </p>
            <Button size="lg" variant="secondary" className="group">
              Shop Our Biggest Sale!
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="relative h-64 md:h-96 rounded-xl overflow-hidden">
            {/* Image de fond */}
            <img
              src="https://ae-pic-a1.aliexpress-media.com/kf/Sd62237f5a19c407a8fa38324af8bc047m.jpg_220x220q75.jpg_.avif"
              alt="Product"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay avec flou */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <div className="text-6xl md:text-8xl font-bold text-white/20">SALE</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
