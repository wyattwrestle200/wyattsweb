import { motion } from "framer-motion";
import { ExternalLink, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const portfolioItems = [
  {
    title: "Summit Roofing Co.",
    category: "Contractor",
    description: "A modern, trustworthy website for a local roofing contractor featuring service areas, project gallery, and lead capture.",
    gradient: "from-amber-500/20 to-orange-600/20",
    accentColor: "text-amber-400",
    features: ["Lead Generation Forms", "Project Gallery", "Service Area Maps", "Customer Reviews"],
  },
  {
    title: "Bella's Italian Kitchen",
    category: "Restaurant",
    description: "Warm and inviting restaurant website with online menu, reservations system, and stunning food photography integration.",
    gradient: "from-red-500/20 to-rose-600/20",
    accentColor: "text-red-400",
    features: ["Online Reservations", "Digital Menu", "Photo Gallery", "Contact Integration"],
  },
  {
    title: "CrossFit Hudson Valley",
    category: "Fitness",
    description: "High-energy fitness studio website with class schedules, membership sign-ups, and trainer profiles.",
    gradient: "from-green-500/20 to-emerald-600/20",
    accentColor: "text-green-400",
    features: ["Class Scheduling", "Membership Portal", "Trainer Bios", "Progress Tracking"],
  },
  {
    title: "Serenity Spa & Wellness",
    category: "Health & Beauty",
    description: "Elegant spa website featuring online booking, service menu, and gift card purchases with a calming aesthetic.",
    gradient: "from-purple-500/20 to-violet-600/20",
    accentColor: "text-purple-400",
    features: ["Online Booking", "Service Catalog", "Gift Cards", "Virtual Tours"],
  },
  {
    title: "Hudson Auto Repair",
    category: "Automotive",
    description: "Professional auto shop website with service scheduling, pricing transparency, and customer reviews integration.",
    gradient: "from-blue-500/20 to-cyan-600/20",
    accentColor: "text-blue-400",
    features: ["Service Scheduling", "Price Estimates", "Customer Portal", "Review Integration"],
  },
  {
    title: "The Corner Bakery",
    category: "Food & Beverage",
    description: "Charming bakery website showcasing daily specials, custom order forms, and a gallery of delicious creations.",
    gradient: "from-pink-500/20 to-fuchsia-600/20",
    accentColor: "text-pink-400",
    features: ["Custom Orders", "Daily Specials", "Photo Gallery", "Catering Menu"],
  },
];

const Portfolio = () => {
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
                <motion.div
                  whileHover={{ x: -5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <ArrowLeft className="w-4 h-4" />
                </motion.div>
                Back to Home
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">MY WORK</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Local Business <span className="gradient-text">Designs</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Example website designs crafted for local businesses. Each design is tailored to 
              attract customers and drive conversions.
            </p>
          </motion.div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30, rotateX: -10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: 2,
                  z: 50,
                }}
                className="group perspective-1000"
              >
                <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-500 transform-gpu">
                  {/* Preview Area */}
                  <div className={`aspect-video bg-gradient-to-br ${item.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center p-6">
                        <motion.div 
                          className={`font-display text-4xl font-bold ${item.accentColor} mb-2`}
                          whileHover={{ scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {item.title.split(" ")[0]}
                        </motion.div>
                        <div className="text-muted-foreground text-sm">
                          {item.title.split(" ").slice(1).join(" ")}
                        </div>
                      </div>
                    </div>
                    
                    {/* Hover overlay */}
                    <motion.div 
                      className="absolute inset-0 bg-background/95 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-center p-6">
                        <h4 className="font-display font-semibold mb-4">Features Include:</h4>
                        <ul className="text-sm text-muted-foreground space-y-2">
                          {item.features.map((feature) => (
                            <li key={feature} className="flex items-center justify-center gap-2">
                              <span className={`w-1.5 h-1.5 rounded-full ${item.accentColor.replace('text-', 'bg-')}`} />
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
                      <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                      <span className={`text-xs font-medium px-3 py-1 rounded-full bg-primary/10 ${item.accentColor}`}>
                        {item.category}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center mt-20"
          >
            <p className="text-muted-foreground mb-6">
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
