import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { BeforeAfter } from "@/components/BeforeAfter";
import { UseCases } from "@/components/UseCases";
import { SaleCTA } from "@/components/SaleCTA";
import { EbookSection } from "@/components/EbookSection";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navigation />
      <Hero />
      <ProductGrid />
      <EbookSection />
      <BeforeAfter />
      <UseCases />
      <SaleCTA />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
