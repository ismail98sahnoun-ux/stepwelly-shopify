import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import saleCTAInsole from "@/assets/sale-cta-insole-new.png";

export const SaleCTA = () => {
  const navigate = useNavigate();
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
            <Button size="lg" variant="secondary" className="group" onClick={() => navigate('/product/massage-insole')}>
              Shop Our Biggest Sale!
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div 
            className="relative h-64 md:h-96 rounded-xl flex items-center justify-center overflow-hidden cursor-pointer transition-transform hover:scale-105"
            onClick={() => navigate('/product/massage-insole')}
          >
            <img
              src={saleCTAInsole}
              alt="Stepwelly Orange Massage Insole - Click to shop"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
