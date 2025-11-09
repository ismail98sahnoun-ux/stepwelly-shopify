import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Package } from "lucide-react";

interface BundleOfferProps {
  onAddBundle: () => void;
  originalPrice: number;
  bundlePrice: number;
  currencyCode: string;
  quantity: number;
  discount: number;
}

export const BundleOffer = ({ onAddBundle, originalPrice, bundlePrice, currencyCode, quantity, discount }: BundleOfferProps) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 34,
    seconds: 56
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const savings = ((originalPrice * quantity) - bundlePrice).toFixed(2);

  return (
    <Card className="p-3 md:p-4 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 relative overflow-hidden hover:shadow-lg transition-shadow">
      <Badge className="absolute top-2 right-2 md:top-3 md:right-3 bg-destructive text-destructive-foreground text-[10px] md:text-xs">
        Save {discount}%
      </Badge>
      
      <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
        <div className="bg-primary/20 p-1.5 md:p-2 rounded-lg">
          <Package className="w-4 h-4 md:w-5 md:h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-bold mb-0.5 md:mb-1">Buy {quantity} Pairs</h3>
          <p className="text-[10px] md:text-xs text-muted-foreground">Save {currencyCode} {savings}</p>
        </div>
      </div>

      <div className="flex items-baseline gap-1.5 md:gap-2 mb-2 md:mb-3">
        <span className="text-xl md:text-2xl font-bold text-primary">
          {currencyCode} {bundlePrice.toFixed(2)}
        </span>
        <span className="text-xs md:text-sm text-muted-foreground line-through">
          {currencyCode} {(originalPrice * quantity).toFixed(2)}
        </span>
      </div>

      <div className="flex items-center gap-1.5 md:gap-2 mb-2 md:mb-3 text-[10px] md:text-xs">
        <Clock className="w-3 h-3 text-destructive" />
        <span className="font-semibold">Offer ends:</span>
        <span className="font-mono bg-background px-1 md:px-1.5 py-0.5 rounded text-[10px] md:text-xs">
          {String(timeLeft.hours).padStart(2, '0')}:
          {String(timeLeft.minutes).padStart(2, '0')}:
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>

      <Button 
        onClick={onAddBundle} 
        className="w-full text-sm md:text-base" 
        size="sm"
      >
        Add {quantity} Pairs to Cart
      </Button>

      <p className="text-[10px] md:text-xs text-center text-muted-foreground mt-1.5 md:mt-2">
        ✓ Free shipping • ✓ 30-day guarantee
      </p>
    </Card>
  );
};
