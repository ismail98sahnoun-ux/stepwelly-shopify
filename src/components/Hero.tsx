import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroInsole from "@/assets/hero-insole.png";
export const Hero = () => {
  const navigate = useNavigate();
  return (
    <section
      className="relative min-h-[600px] flex items-center justify-center overflow-hidden"
      style={{
        background: "var(--gradient-hero)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-primary-foreground space-y-6 z-10">
          <div className="flex items-center gap-1 text-sm">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="ml-2">Rated 4.8 by 1,000+ customers</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">Buy the real comfort With the real price</h1>

          <p className="text-xl opacity-90">Stop being SCAMMED</p>
          <p className="text-xl opacity-90">Your Feet Deserve Better !</p>

          <Button
            size="lg"
            variant="secondary"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold text-lg px-8"
            onClick={() => navigate("/product/massage-insole")}
          >
            SHOP OUR BIGGEST SALE!
          </Button>
        </div>

        <div className="relative">
          <div className="relative z-10">
            <img
              src={heroInsole}
              alt="Massage Insole"
              className="w-full mx-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => navigate("/product/massage-insole")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
