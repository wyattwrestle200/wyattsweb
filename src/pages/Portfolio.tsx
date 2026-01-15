import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const portfolioItems = [
  {
    title: "Summit Roofing Co.",
    category: "Roofing Contractor",
    description: "A professional roofing company website designed to generate leads and showcase their expertise.",
    features: ["Lead capture forms", "Project gallery", "Customer testimonials"],
    result: "3x more quote requests",
  },
  {
    title: "Bella's Italian Kitchen",
    category: "Restaurant",
    description: "An elegant restaurant website featuring their menu and online reservations.",
    features: ["Online reservations", "Digital menu", "Photo gallery"],
    result: "40% more bookings",
  },
  {
    title: "CrossFit Westchester",
    category: "Fitness Studio",
    description: "A dynamic fitness studio website that streamlines the membership signup process.",
    features: ["Class schedule", "Membership signup", "Trainer profiles"],
    result: "25 new members",
  },
  {
    title: "Hudson Valley Dental",
    category: "Healthcare",
    description: "A modern dental practice website focused on patient comfort and easy appointment booking.",
    features: ["Online booking", "Service pages", "Patient forms"],
    result: "50% more appointments",
  },
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 md:pt-28">
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-6">
            <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mb-12">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-3 block">Portfolio</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">Websites that drive results</h1>
              <p className="text-muted-foreground text-lg">Example designs showcasing how strategic web design helps local businesses.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {portfolioItems.map((item, index) => (
                <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="warm-card p-6 hover:shadow-lg hover:border-accent/30 transition-all">
                  <h3 className="font-display text-xl font-semibold text-primary mb-1">{item.title}</h3>
                  <span className="text-sm text-accent font-medium">{item.category}</span>
                  <p className="text-muted-foreground text-sm mt-3 mb-4">{item.description}</p>
                  <div className="space-y-2 mb-4">
                    {item.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-teal" />
                        <span className="text-muted-foreground">{f}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-semibold text-accent">Result: {item.result}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-center mt-16 py-12 bg-primary rounded-2xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">Ready to grow your business?</h2>
              <Link to="/#contact">
                <Button variant="hero" size="xl">Get Your Free Audit</Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
