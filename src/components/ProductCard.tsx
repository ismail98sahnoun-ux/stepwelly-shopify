import { ShopifyProduct } from "@/lib/shopify";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import productKit from "@/assets/product-kit.png";
import massageInsole from "@/assets/massage-insole.png";

interface ProductCardProps {
  product: ShopifyProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore(state => state.addItem);
  const navigate = useNavigate();
  const { node } = product;
  
  const price = node.priceRange.minVariantPrice;
  const image = node.images.edges[0]?.node;
  const variant = node.variants.edges[0]?.node;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!variant) return;

    const cartItem = {
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || []
    };
    
    addItem(cartItem);
    toast.success("Added to cart", {
      description: `${node.title} has been added to your cart.`,
      position: "bottom-center",
    });
  };

  const handleCardClick = () => {
    navigate(`/product/${node.handle}`);
  };

  return (
    <Card 
      className="overflow-hidden cursor-pointer group hover:shadow-lg transition-all duration-300"
      onClick={handleCardClick}
    >
      <div className="relative bg-primary aspect-square overflow-hidden">
        <img
          src={image?.url || productKit}
          alt={node.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-lg line-clamp-2">{node.title}</h3>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {(variant?.compareAtPrice || node.handle === "compression-socks") && (
              <span className="text-lg text-muted-foreground line-through">
                {node.handle === "compression-socks" 
                  ? `${price.currencyCode} ${(parseFloat(price.amount) * 1.5).toFixed(2)}`
                  : `${variant.compareAtPrice.currencyCode} ${parseFloat(variant.compareAtPrice.amount).toFixed(2)}`
                }
              </span>
            )}
            <span className="text-2xl font-bold text-primary">
              {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
            </span>
          </div>
        </div>
        
        <Button 
          onClick={handleAddToCart}
          className="w-full"
          size="lg"
        >
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};
