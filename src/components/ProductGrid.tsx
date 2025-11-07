import { useEffect, useState } from "react";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";
import { Loader2 } from "lucide-react";

export const ProductGrid = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts(20);
        setProducts(data);
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center py-20">
          <h2 className="text-3xl font-bold mb-4">No Products Yet</h2>
          <p className="text-muted-foreground text-lg">
            Products will appear here once they're added to your store.
          </p>
        </div>
      </div>
    );
  }

  // Filter products by tags
  const limitedTimeKits = products.filter(p => 
    p.node.tags?.join(',').toLowerCase().includes('limited time')
  ).slice(0, 3);
  
  const bestSellers = products.filter(p => 
    p.node.tags?.join(',').toLowerCase().includes('best seller')
  ).slice(0, 5);

  return (
    <>
      {/* Limited Time Kits Section */}
      {limitedTimeKits.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-2">
              <span className="text-primary">Limited Time</span> Kits
            </h2>
            <p className="text-muted-foreground">All kits at €20 each - Special offer!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {limitedTimeKits.map((product) => (
              <ProductCard key={product.node.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Best Sellers Section */}
      {bestSellers.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16 bg-muted/30">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-2">
              <span className="text-primary">Best</span> Sellers
            </h2>
            <p className="text-muted-foreground">Our most popular products for foot comfort</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.node.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </>
  );
};
