import { Navigation } from "@/components/Navigation";
import { UseCases } from "@/components/UseCases";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Award, Users } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-6" style={{ background: 'var(--gradient-hero)' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
              Our Story
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Born from a simple belief: everyone deserves to walk pain-free
            </p>
          </div>
        </section>

        {/* Brand Story */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Walking Through Pain No More
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Stepwelly was founded by a team of podiatrists and biomechanical engineers who witnessed 
                  too many people suffering from preventable foot pain. We saw how everyday activities became 
                  challenges, and how quality of life diminished due to inadequate foot support.
                </p>
                <p>
                  After years of research and development, we created our revolutionary massage insole technology 
                  that combines orthotic science with comfort innovation. Our mission became clear: to help people 
                  rediscover the joy of movement, one step at a time.
                </p>
                <p>
                  Today, Stepwelly has helped over 10,000 people walk, stand, and live pain-free. But we're just 
                  getting started.
                </p>
              </div>
            </div>
            <div className="relative">
              <Card className="overflow-hidden border-none shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop"
                  alt="Stepwelly team"
                  className="w-full h-[400px] object-cover"
                />
              </Card>
            </div>
          </div>

          {/* Mission & Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide innovative foot comfort solutions that empower people to live active, pain-free lives
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Our Passion</h3>
                <p className="text-muted-foreground">
                  We're passionate about helping people rediscover the simple joy of walking without pain
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Our Quality</h3>
                <p className="text-muted-foreground">
                  Every product is rigorously tested and backed by podiatric science and real-world results
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Our Community</h3>
                <p className="text-muted-foreground">
                  Join thousands of satisfied customers who have transformed their daily comfort with Stepwelly
                </p>
              </CardContent>
            </Card>
          </div>

          {/* What Makes Us Unique */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              What Makes Stepwelly Different
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-primary">1</span>
                  </div>
                  <h3 className="text-xl font-bold">Science-Backed Design</h3>
                  <p className="text-muted-foreground">
                    Developed with podiatrists and biomechanical engineers, our insoles are based on years of 
                    research into foot health and pain relief.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <h3 className="text-xl font-bold">Premium Materials</h3>
                  <p className="text-muted-foreground">
                    We use only the highest quality materials that are durable, breathable, and designed to 
                    maintain their shape and support over time.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <h3 className="text-xl font-bold">30-Day Guarantee</h3>
                  <p className="text-muted-foreground">
                    We're so confident in our products that we offer a 30-day satisfaction guarantee. If you're 
                    not completely satisfied, we'll make it right.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Customer Impact Stats */}
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10,000+</div>
                <p className="text-muted-foreground font-medium">Happy Customers</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">4.8★</div>
                <p className="text-muted-foreground font-medium">Average Rating</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</div>
                <p className="text-muted-foreground font-medium">Would Recommend</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-muted py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join the Stepwelly Family
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Experience the difference that proper foot support can make in your daily life
            </p>
            <a 
              href="/products" 
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold text-lg"
            >
              Shop Our Products
            </a>
          </div>
        </section>
      </main>

      <UseCases />
      <Footer />
    </div>
  );
};

export default About;
