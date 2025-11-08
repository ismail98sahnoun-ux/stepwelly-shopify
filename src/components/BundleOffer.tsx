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
}

export const BundleOffer = ({ onAddBundle, originalPrice, bundlePrice, currencyCode }: BundleOfferProps) => {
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

  const savings = ((originalPrice * 2) - bundlePrice).toFixed(2);
  const discount = Math.round(((originalPrice * 2 - bundlePrice) / (originalPrice * 2)) * 100);

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 relative overflow-hidden">
      <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
        Save {discount}%
      </Badge>
      
      <div className="flex items-start gap-4 mb-4">
        <div className="bg-primary/20 p-3 rounded-lg">
          <Package className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold mb-1">Bundle & Save</h3>
          <p className="text-sm text-muted-foreground">Buy 2 pairs and save {currencyCode} {savings}</p>
        </div>
      </div>

      <div className="flex items-baseline gap-3 mb-4">
        <span className="text-3xl font-bold text-primary">
          {currencyCode} {bundlePrice.toFixed(2)}
        </span>
        <span className="text-lg text-muted-foreground line-through">
          {currencyCode} {(originalPrice * 2).toFixed(2)}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-4 text-sm">
        <Clock className="w-4 h-4 text-destructive" />
        <span className="font-semibold">Offer ends in:</span>
        <span className="font-mono bg-background px-2 py-1 rounded">
          {String(timeLeft.hours).padStart(2, '0')}:
          {String(timeLeft.minutes).padStart(2, '0')}:
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>

      <Button 
        onClick={onAddBundle} 
        className="w-full" 
        size="lg"
      >
        Add Bundle to Cart
      </Button>

      <p className="text-xs text-center text-muted-foreground mt-3">
        ✓ Free shipping included • ✓ 30-day guarantee
      </p>
    </Card>
  );
};
