import { Navigation } from "@/components/Navigation";
import { UseCases } from "@/components/UseCases";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, Clock, MapPin } from "lucide-react";

const Shipping = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 px-6" style={{ background: 'var(--gradient-hero)' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Shipping Information
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Fast, reliable delivery to your doorstep
            </p>
          </div>
        </section>

        {/* Shipping Methods */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Truck className="h-6 w-6 text-primary" />
                  <CardTitle>Standard Shipping</CardTitle>
                </div>
                <CardDescription>Free on orders over $50</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Delivered within 5-7 business days
                </p>
                <p className="font-semibold">$5.99 for orders under $50</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Package className="h-6 w-6 text-primary" />
                  <CardTitle>Express Shipping</CardTitle>
                </div>
                <CardDescription>Fast delivery when you need it</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Delivered within 2-3 business days
                </p>
                <p className="font-semibold">$12.99</p>
              </CardContent>
            </Card>
          </div>

          {/* Shipping Details */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-primary" />
                  <CardTitle>Processing Time</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.
                </p>
                <p className="text-muted-foreground">
                  If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-primary" />
                  <CardTitle>International Shipping</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  We currently ship to the United States, Canada, United Kingdom, and select European countries.
                </p>
                <p className="text-muted-foreground">
                  International shipping rates are calculated at checkout based on destination and package weight.
                </p>
                <p className="text-muted-foreground">
                  Please note that international orders may be subject to import duties and taxes, which are the responsibility of the customer.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Tracking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  You will receive a tracking number via email once your order has shipped. Use this number to track your package on our carrier's website.
                </p>
                <p className="text-muted-foreground">
                  If you don't receive a tracking number within 3 business days of placing your order, please contact our support team.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lost or Damaged Packages</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  If your package appears to be lost or arrives damaged, please contact us immediately at support@stepwelly.com with your order number and photos of any damage.
                </p>
                <p className="text-muted-foreground">
                  We will work with the carrier to resolve the issue and ensure you receive your products.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <UseCases />
      <Footer />
    </div>
  );
};

export default Shipping;
