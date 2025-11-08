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
  complementaryProducts?: string[];
}

export const BundleOffer = ({ onAddBundle, originalPrice, bundlePrice, currencyCode, quantity, discount, complementaryProducts }: BundleOfferProps) => {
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
    <Card className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 relative overflow-hidden hover:shadow-lg transition-shadow">
      <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground">
        Save {discount}%
      </Badge>
      
      <div className="flex items-start gap-3 mb-3">
        <div className="bg-primary/20 p-2 rounded-lg">
          <Package className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold mb-1">Buy {quantity} Pairs</h3>
          <p className="text-xs text-muted-foreground">Save {currencyCode} {savings}</p>
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-2xl font-bold text-primary">
          {currencyCode} {bundlePrice.toFixed(2)}
        </span>
        <span className="text-sm text-muted-foreground line-through">
          {currencyCode} {(originalPrice * quantity).toFixed(2)}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-3 text-xs">
        <Clock className="w-3 h-3 text-destructive" />
        <span className="font-semibold">Offer ends:</span>
        <span className="font-mono bg-background px-1.5 py-0.5 rounded text-xs">
          {String(timeLeft.hours).padStart(2, '0')}:
          {String(timeLeft.minutes).padStart(2, '0')}:
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>

      <Button 
        onClick={onAddBundle} 
        className="w-full" 
        size="default"
      >
        Add {quantity} Pairs
      </Button>

      {complementaryProducts && complementaryProducts.length > 0 && (
        <div className="mt-2 pt-2 border-t">
          <p className="text-xs font-semibold mb-1">🎁 Includes FREE:</p>
          <ul className="text-xs text-muted-foreground space-y-0.5">
            {complementaryProducts.map((product, idx) => (
              <li key={idx}>• {product}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-xs text-center text-muted-foreground mt-2">
        ✓ Free shipping • ✓ 30-day guarantee
      </p>
    </Card>
  );
};
