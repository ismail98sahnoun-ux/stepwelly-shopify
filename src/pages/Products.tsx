import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navigation } from "@/components/Navigation";
import { ProductGrid } from "@/components/ProductGrid";
import { EbookSection } from "@/components/EbookSection";
import { UseCases } from "@/components/UseCases";
import { Footer } from "@/components/Footer";

const Products = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navigation />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our premium collection designed for your wellness
          </p>
        </div>
        <ProductGrid />
      </div>
      <EbookSection />
      <UseCases />
      <Footer />
    </div>
  );
};

export default Products;
