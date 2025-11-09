import { Navigation } from "@/components/Navigation";
import { UseCases } from "@/components/UseCases";
import { Footer } from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Package, Truck, RefreshCw, Ruler } from "lucide-react";

const FAQ = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 px-6" style={{ background: 'var(--gradient-hero)' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Find answers to common questions about our products and services
            </p>
          </div>
        </section>

        {/* FAQ Sections */}
        <section className="max-w-4xl mx-auto px-6 py-16 space-y-12">
          
          {/* Products Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <Package className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Products</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-2">
              <AccordionItem value="product-1" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  What are Stepwelly Massage Insoles?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Stepwelly Massage Insoles are premium orthotic inserts designed to provide superior comfort and support for your feet. They feature advanced cushioning technology, arch support, and massage points that help relieve foot pain and fatigue throughout the day.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="product-2" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  How do the insoles help with foot pain?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Our insoles work by providing proper arch support, distributing pressure evenly across your foot, and cushioning impact with each step. The massage points stimulate blood flow and help reduce tension in your feet, which can alleviate pain from conditions like plantar fasciitis, flat feet, and general foot fatigue.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="product-3" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  Are the insoles suitable for all-day wear?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes! Our insoles are specifically designed for all-day comfort. The breathable materials keep your feet cool and dry, while the ergonomic design provides continuous support without causing discomfort during extended wear.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="product-4" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  What's included in the Plantar Fasciitis Relief Kit?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  The kit includes our premium massage insoles, a foot roller for targeted relief, and a comprehensive guide with exercises and tips for managing plantar fasciitis. It's a complete solution for foot pain relief and recovery.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="product-5" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  Can I use the insoles with any type of shoe?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Our insoles work with most types of footwear, including sneakers, work boots, casual shoes, and athletic shoes. They may not fit well in very tight-fitting shoes, high heels, or sandals. For best results, use them in shoes with removable insoles.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Sizing Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <Ruler className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Sizing & Fit</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-2">
              <AccordionItem value="size-1" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  How do I choose the right size?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Our insoles come in standard shoe sizes. Simply select the size that matches your regular shoe size. If you're between sizes, we recommend choosing the larger size and trimming if needed. Each pair includes trimming guidelines.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="size-2" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  Can I trim the insoles to fit my shoes?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes! Our insoles are designed to be trimmable. Each pair comes with clear trim lines and instructions. Simply trace your original insole or follow the sizing guide, then carefully cut along the marked lines for a perfect fit.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="size-3" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  What if the insoles don't fit properly?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  If your insoles don't fit as expected, please contact our customer service team within 30 days of purchase. We'll help troubleshoot the fit or arrange an exchange for a different size (untrimmed insoles only).
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="size-4" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  Is there a break-in period?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Some customers may experience a brief adjustment period of 3-7 days as your feet adapt to the new support and alignment. Start by wearing them for a few hours each day and gradually increase wear time. This is normal and the discomfort should subside as your feet adjust.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Shipping Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <Truck className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Shipping & Delivery</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-2">
              <AccordionItem value="ship-1" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  How long does shipping take?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Standard shipping takes 5-7 business days, while express shipping takes 2-3 business days. All orders are processed within 1-2 business days. You'll receive a tracking number once your order ships.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="ship-2" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  Do you offer free shipping?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes! We offer free standard shipping on all orders over $50. Orders under $50 have a flat shipping rate of $5.99.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="ship-3" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  Do you ship internationally?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes, we ship to the United States, Canada, United Kingdom, and select European countries. International shipping rates are calculated at checkout. Please note that international orders may be subject to import duties and taxes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="ship-4" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  How can I track my order?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Once your order ships, you'll receive an email with a tracking number. Use this number on our carrier's website to track your package in real-time. If you don't receive tracking information within 3 business days, please contact us.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Returns Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <RefreshCw className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Returns & Exchanges</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-2">
              <AccordionItem value="return-1" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  What is your return policy?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We offer a 30-day satisfaction guarantee. If you're not completely satisfied with your purchase, you can return it within 30 days of delivery for a full refund. Items must be in new, unused condition with original packaging.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="return-2" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  How do I start a return?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Contact our customer service team at support@stepwelly.com with your order number and reason for return. We'll provide you with a return authorization and shipping instructions. Please note that return shipping costs are the customer's responsibility unless the item is defective.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="return-3" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  Can I exchange my insoles for a different size?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes! We offer free exchanges for different sizes within 30 days of purchase, as long as the insoles are untrimmed and in new condition. Contact us to arrange an exchange.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="return-4" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  How long does it take to process a refund?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Once we receive your returned item, we'll inspect it and process your refund within 5-7 business days. The refund will be issued to your original payment method. Please allow an additional 5-10 business days for the refund to appear in your account.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="return-5" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline">
                  What if my product arrives damaged or defective?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  If your product arrives damaged or defective, please contact us immediately with photos of the damage. We'll arrange a free replacement or full refund, including return shipping costs. Your satisfaction is our priority.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

        </section>

        {/* Contact Section */}
        <section className="bg-muted py-12 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
            <p className="text-muted-foreground mb-6">
              Can't find the answer you're looking for? Our customer support team is here to help.
            </p>
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
            >
              Contact Support
            </a>
          </div>
        </section>
      </main>

      <UseCases />
      <Footer />
    </div>
  );
};

export default FAQ;
