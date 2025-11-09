import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const FootPainFreeStats = () => {
  const navigate = useNavigate();

  const stats = [
    {
      percentage: 95,
      title: "Reduced Foot Pain:",
      description: "Arch support & cushioning significantly help foot pain."
    },
    {
      percentage: 94,
      title: "Improved Comfort:",
      description: "Comfort with every step, minimizing fatigue & discomfort."
    },
    {
      percentage: 90,
      title: "Reduce Injury Risk:",
      description: "Cushioning & support helps reduce the risk of foot injuries."
    }
  ];

  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Heading */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold">
              The Future Is <span className="text-primary">Foot Pain-Free</span>
            </h2>
          </div>

          {/* Right side - Stats */}
          <div className="space-y-6">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="relative w-20 h-20">
                    <svg className="w-20 h-20 transform -rotate-90">
                      <circle
                        cx="40"
                        cy="40"
                        r="36"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-muted"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="36"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 36}`}
                        strokeDashoffset={`${2 * Math.PI * 36 * (1 - stat.percentage / 100)}`}
                        className="text-primary transition-all duration-1000"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-primary">{stat.percentage}%</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{stat.title}</h3>
                  <p className="text-muted-foreground">{stat.description}</p>
                </div>
              </div>
            ))}
            
            <p className="text-sm text-muted-foreground italic mt-6">
              * Results according to clinical/consumer studies.
            </p>

            <Button 
              size="lg" 
              className="w-full sm:w-auto px-12 py-6 text-lg font-bold mt-4"
              onClick={() => {
                navigate("/product/massage-insole");
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              CLAIM OFFER
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
