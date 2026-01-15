import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const portfolioItems = [
  {
    title: "Summit Roofing Co.",
    category: "Contractor",
    description: "A modern, trustworthy website for a local roofing contractor featuring service areas, project gallery, and lead capture.",
    gradient: "from-amber-500/20 to-orange-600/20",
    accentColor: "text-amber-400",
  },
  {
    title: "Bella's Italian Kitchen",
    category: "Restaurant",
    description: "Warm and inviting restaurant website with online menu, reservations system, and stunning food photography integration.",
    gradient: "from-red-500/20 to-rose-600/20",
    accentColor: "text-red-400",
  },
  {
    title: "CrossFit Hudson Valley",
    category: "Fitness",
    description: "High-energy fitness studio website with class schedules, membership sign-ups, and trainer profiles.",
    gradient: "from-green-500/20 to-emerald-600/20",
    accentColor: "text-green-400",
  },
  {
    title: "Serenity Spa & Wellness",
    category: "Health & Beauty",
    description: "Elegant spa website featuring online booking, service menu, and gift card purchases with a calming aesthetic.",
    gradient: "from-purple-500/20 to-violet-600/20",
    accentColor: "text-purple-400",
  },
  {
    title: "Hudson Auto Repair",
    category: "Automotive",
    description: "Professional auto shop website with service scheduling, pricing transparency, and customer reviews integration.",
    gradient: "from-blue-500/20 to-cyan-600/20",
    accentColor: "text-blue-400",
  },
  {
    title: "The Corner Bakery",
    category: "Food & Beverage",
    description: "Charming bakery website showcasing daily specials, custom order forms, and a gallery of delicious creations.",
    gradient: "from-pink-500/20 to-fuchsia-600/20",
    accentColor: "text-pink-400",
  },
];

const PortfolioSection = () => {
  return (
    <section id="work" className="py-32 relative">
      <div className="absolute inset-0 hero-glow opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">EXAMPLE WORK</span>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Local Business <span className="gradient-text">Designs</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Example website designs crafted for local businesses. Each design is tailored to 
            attract customers and drive conversions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-500">
                {/* Preview Area */}
                <div className={`aspect-[4/3] bg-gradient-to-br ${item.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className={`font-display text-3xl font-bold ${item.accentColor} mb-2`}>
                        {item.title.split(" ")[0]}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {item.title.split(" ").slice(1).join(" ")}
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button variant="hero" size="lg">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Design
                    </Button>
                  </div>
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Want a custom design for your business?
          </p>
          <Button 
            variant="heroOutline" 
            size="xl"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Let's Talk About Your Project
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
