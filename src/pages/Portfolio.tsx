import { motion } from "framer-motion";
import { ArrowLeft, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ExampleWebsitePreview from "@/components/ExampleWebsitePreview";
import { useState } from "react";

const portfolioItems = [
  {
    title: "Summit Roofing Co.",
    category: "Contractor",
    description: "A modern, trustworthy website for a local roofing contractor featuring service areas, project gallery, and lead capture.",
    accentHue: 30,
    features: ["Lead Generation Forms", "Project Gallery", "Service Area Maps", "Customer Reviews"],
  },
  {
    title: "Bella's Italian Kitchen",
    category: "Restaurant",
    description: "Warm and inviting restaurant website with online menu, reservations system, and stunning food photography integration.",
    accentHue: 0,
    features: ["Online Reservations", "Digital Menu", "Photo Gallery", "Contact Integration"],
  },
  {
    title: "CrossFit Hudson Valley",
    category: "Fitness",
    description: "High-energy fitness studio website with class schedules, membership sign-ups, and trainer profiles.",
    accentHue: 150,
    features: ["Class Scheduling", "Membership Portal", "Trainer Bios", "Progress Tracking"],
  },
  {
    title: "Serenity Spa & Wellness",
    category: "Health & Beauty",
    description: "Elegant spa website featuring online booking, service menu, and gift card purchases with a calming aesthetic.",
    accentHue: 270,
    features: ["Online Booking", "Service Catalog", "Gift Cards", "Virtual Tours"],
  },
  {
    title: "Hudson Auto Repair",
    category: "Automotive",
    description: "Professional auto shop website with service scheduling, pricing transparency, and customer reviews integration.",
    accentHue: 199,
    features: ["Service Scheduling", "Price Estimates", "Customer Portal", "Review Integration"],
  },
  {
    title: "The Corner Bakery",
    category: "Food & Beverage",
    description: "Charming bakery website showcasing daily specials, custom order forms, and a gallery of delicious creations.",
    accentHue: 330,
    features: ["Custom Orders", "Daily Specials", "Photo Gallery", "Catering Menu"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const Portfolio = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link to="/">
              <Button variant="ghost" className="mb-8 group">
                <motion.div whileHover={{ x: -5 }} transition={{ type: "spring", stiffness: 400 }}>
                  <ArrowLeft className="w-4 h-4" />
                </motion.div>
                Back to Home
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-8"
          >
            <span className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">
              Portfolio
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
              Example <span className="gradient-text">Designs</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl font-light">
              Concept designs demonstrating how I approach building websites 
              that attract customers and drive conversions.
            </p>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center gap-3 mb-16 px-5 py-3.5 rounded-xl bg-card/50 border border-border/50 w-fit"
          >
            <Info className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-sm text-muted-foreground font-light">
              These are concept designs for fictional businesses — not live client websites.
            </span>
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-8 max-w-5xl"
          >
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.title}
                variants={cardVariants}
                onHoverStart={() => setActiveCard(index)}
                onHoverEnd={() => setActiveCard(null)}
                className="group"
              >
                <motion.div
                  className="relative overflow-hidden rounded-2xl border border-border/30 bg-card/20 hover:border-primary/30 transition-all duration-500"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Browser Preview */}
                  <div className="aspect-[4/3] relative overflow-hidden border-b border-border/20">
                    {/* Browser chrome */}
                    <div className="absolute top-0 left-0 right-0 z-10 flex items-center gap-1.5 px-3 py-1.5 bg-card/95 border-b border-border/20">
                      <div className="w-2 h-2 rounded-full bg-destructive/50" />
                      <div className="w-2 h-2 rounded-full bg-accent/30" />
                      <div className="w-2 h-2 rounded-full bg-primary/30" />
                      <div className="flex-1 mx-2 h-4 rounded bg-secondary/40 flex items-center px-2">
                        <span className="text-[7px] text-muted-foreground truncate font-mono">
                          {item.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20)}.com
                        </span>
                      </div>
                    </div>

                    <div className="pt-7 h-full">
                      <ExampleWebsitePreview
                        title={item.title}
                        category={item.category}
                        accentHue={item.accentHue}
                      />
                    </div>

                    {/* Hover overlay */}
                    <motion.div
                      className="absolute inset-0 bg-background/95 flex items-center justify-center z-20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: activeCard === index ? 1 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ pointerEvents: activeCard === index ? "auto" : "none" }}
                    >
                      <div className="text-center p-6">
                        <h4 className="font-display font-bold mb-4 text-lg">Features</h4>
                        <ul className="text-sm text-muted-foreground space-y-2.5">
                          {item.features.map((feature) => (
                            <li key={feature} className="flex items-center justify-center gap-2">
                              <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: `hsl(${item.accentHue}, 70%, 55%)` }}
                              />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Info */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-display text-xl font-bold tracking-tight">{item.title}</h3>
                      <span
                        className="text-xs font-medium px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: `hsl(${item.accentHue}, 70%, 55% / 0.1)`,
                          color: `hsl(${item.accentHue}, 70%, 65%)`,
                        }}
                      >
                        {item.category}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light mb-1">
                      {item.description}
                    </p>
                    <span className="text-xs text-muted-foreground/50 italic font-light">Concept design</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-24"
          >
            <p className="text-muted-foreground mb-6 font-light">
              Want a custom design for your business?
            </p>
            <Link to="/#contact">
              <Button variant="hero" size="xl">
                Let's Talk About Your Project
              </Button>
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
