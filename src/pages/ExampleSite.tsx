import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const siteData: Record<string, {
  name: string;
  tagline: string;
  accentHue: number;
  heroHeading: string;
  heroSub: string;
  sections: { title: string; items: string[] }[];
  testimonial: { text: string; author: string };
}> = {
  "summit-roofing": {
    name: "Summit Roofing Co.",
    tagline: "Your Trusted Local Roofers",
    accentHue: 30,
    heroHeading: "Protect What Matters Most",
    heroSub: "Expert roofing services for residential and commercial properties in the Hudson Valley. Licensed, insured, and built on trust.",
    sections: [
      { title: "Our Services", items: ["Roof Replacement", "Storm Damage Repair", "Gutter Installation", "Free Inspections"] },
      { title: "Why Choose Us", items: ["20+ Years Experience", "Lifetime Warranty", "Same-Day Estimates", "Locally Owned"] },
    ],
    testimonial: { text: "Summit replaced our entire roof in just two days. Professional crew, fair pricing, and the result looks amazing.", author: "— Sarah M., Beacon NY" },
  },
  "bellas-italian": {
    name: "Bella's Italian Kitchen",
    tagline: "Authentic Italian, Made with Love",
    accentHue: 0,
    heroHeading: "Taste the Tradition",
    heroSub: "Handmade pasta, wood-fired pizza, and family recipes passed down for three generations. Join us for an unforgettable dining experience.",
    sections: [
      { title: "Menu Highlights", items: ["Truffle Risotto — $24", "Margherita Pizza — $16", "Osso Buco — $32", "Tiramisu — $12"] },
      { title: "Dining Options", items: ["Indoor Seating", "Outdoor Patio", "Private Events", "Catering Available"] },
    ],
    testimonial: { text: "The best Italian food outside of Italy. We come here every Friday night — it's become our family tradition.", author: "— The Rossi Family" },
  },
  "crossfit-hudson": {
    name: "CrossFit Hudson Valley",
    tagline: "Push Your Limits",
    accentHue: 150,
    heroHeading: "Forge Your Strongest Self",
    heroSub: "High-intensity training in a supportive community. Whether you're a beginner or competitor, we'll help you reach your peak.",
    sections: [
      { title: "Programs", items: ["CrossFit Classes", "Olympic Lifting", "Endurance Training", "Nutrition Coaching"] },
      { title: "Membership Perks", items: ["Open Gym Access", "Personal Training", "Community Events", "Progress Tracking App"] },
    ],
    testimonial: { text: "I've been a member for 2 years and I'm in the best shape of my life. The coaches here actually care.", author: "— Mike D., Newburgh" },
  },
  "serenity-spa": {
    name: "Serenity Spa & Wellness",
    tagline: "Relax. Restore. Renew.",
    accentHue: 270,
    heroHeading: "Your Escape Awaits",
    heroSub: "Luxury spa treatments designed to melt away stress and rejuvenate your body, mind, and spirit in a tranquil setting.",
    sections: [
      { title: "Signature Treatments", items: ["Hot Stone Massage — $120", "Aromatherapy Facial — $95", "Deep Tissue Therapy — $110", "Couples Retreat — $250"] },
      { title: "Amenities", items: ["Steam Room", "Meditation Garden", "Herbal Tea Lounge", "Gift Boutique"] },
    ],
    testimonial: { text: "The most peaceful two hours I've had all year. The staff is incredible and the ambiance is pure bliss.", author: "— Jennifer L." },
  },
  "hudson-auto": {
    name: "Hudson Auto Repair",
    tagline: "Honest Work, Fair Prices",
    accentHue: 199,
    heroHeading: "Keep Your Ride Running Right",
    heroSub: "Full-service auto repair with transparent pricing and certified mechanics. No surprises, just quality work you can trust.",
    sections: [
      { title: "Services", items: ["Oil Changes & Tune-Ups", "Brake Repair", "Engine Diagnostics", "State Inspections"] },
      { title: "Our Promise", items: ["Upfront Pricing", "ASE Certified Techs", "Same-Day Service", "Loaner Vehicles"] },
    ],
    testimonial: { text: "Finally found a mechanic I trust. They showed me exactly what was wrong and didn't try to upsell me.", author: "— Tom R., Kingston" },
  },
  "corner-bakery": {
    name: "The Corner Bakery",
    tagline: "Freshly Baked, Daily",
    accentHue: 330,
    heroHeading: "Baked From Scratch Every Morning",
    heroSub: "Artisan breads, decadent pastries, and custom cakes made with locally sourced ingredients. Come smell the difference.",
    sections: [
      { title: "Daily Specials", items: ["Sourdough Loaf — $8", "Almond Croissant — $5", "Blueberry Muffins (4pk) — $10", "Custom Celebration Cake — from $45"] },
      { title: "Order Options", items: ["Walk-In Fresh", "Pre-Order Online", "Catering Platters", "Wedding Cakes"] },
    ],
    testimonial: { text: "Their sourdough bread is heavenly. We drive 30 minutes just to get it every weekend.", author: "— Amy & Chris K." },
  },
};

const slugMap: Record<string, string> = {
  "summit-roofing": "summit-roofing",
  "bellas-italian": "bellas-italian",
  "crossfit-hudson": "crossfit-hudson",
  "serenity-spa": "serenity-spa",
  "hudson-auto": "hudson-auto",
  "corner-bakery": "corner-bakery",
};

const ExampleSite = () => {
  const { slug } = useParams<{ slug: string }>();
  const site = slug ? siteData[slug] : null;

  if (!site) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Site Not Found</h1>
          <Link to="/portfolio">
            <Button variant="hero">Back to Portfolio</Button>
          </Link>
        </div>
      </div>
    );
  }

  const accent = `hsl(${site.accentHue}, 70%, 55%)`;
  const accentLight = `hsl(${site.accentHue}, 70%, 65%)`;
  const accentGlow = `hsl(${site.accentHue}, 70%, 55% / 0.15)`;
  const accentBg = `hsl(${site.accentHue}, 70%, 55% / 0.1)`;

  return (
    <div className="min-h-screen bg-background">
      {/* Back to portfolio bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/50"
      >
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/portfolio">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
            <span className="text-sm text-muted-foreground font-medium">Concept Preview</span>
          </div>
        </div>
      </motion.div>

      {/* Simulated Site */}
      <div className="pt-16">
        {/* Simulated Navbar */}
        <div className="border-b border-border/30 bg-card/30">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: accent }} />
              <span className="font-display font-bold text-lg">{site.name}</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {["Home", "About", "Services", "Contact"].map((item) => (
                <span key={item} className="text-sm text-muted-foreground hover:text-foreground cursor-default transition-colors">{item}</span>
              ))}
              <span
                className="text-sm font-medium px-4 py-2 rounded-full cursor-default"
                style={{ backgroundColor: accent, color: "hsl(220, 20%, 6%)" }}
              >
                Get Quote
              </span>
            </div>
          </div>
        </div>

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative py-32 md:py-44 overflow-hidden"
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[120px] opacity-20"
            style={{ backgroundColor: accent }}
          />
          <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm font-medium tracking-[0.25em] uppercase mb-6 block"
              style={{ color: accentLight }}
            >
              {site.tagline}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-display text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
            >
              {site.heroHeading}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl mx-auto"
            >
              {site.heroSub}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <span
                className="px-8 py-3 rounded-full font-semibold text-base cursor-default"
                style={{ backgroundColor: accent, color: "hsl(220, 20%, 6%)" }}
              >
                Get Started
              </span>
              <span
                className="px-8 py-3 rounded-full font-semibold text-base cursor-default border-2"
                style={{ borderColor: `hsl(${site.accentHue}, 70%, 55% / 0.4)`, color: accentLight }}
              >
                Learn More
              </span>
            </motion.div>
          </div>
        </motion.section>

        {/* Content Sections */}
        {site.sections.map((section, i) => (
          <motion.section
            key={section.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="py-20 border-t border-border/20"
          >
            <div className="container mx-auto px-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-10 text-center">{section.title}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {section.items.map((item) => (
                  <motion.div
                    key={item}
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="p-5 rounded-xl border border-border/30 bg-card/30 text-center cursor-default"
                  >
                    <div className="w-2 h-2 rounded-full mx-auto mb-3" style={{ backgroundColor: accent }} />
                    <span className="text-sm font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        ))}

        {/* Testimonial */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="py-24 border-t border-border/20"
        >
          <div className="container mx-auto px-6 text-center max-w-2xl">
            <div className="w-12 h-1 rounded-full mx-auto mb-8" style={{ backgroundColor: accent }} />
            <p className="text-xl md:text-2xl font-light italic text-muted-foreground mb-6 leading-relaxed">
              "{site.testimonial.text}"
            </p>
            <span className="text-sm font-medium" style={{ color: accentLight }}>{site.testimonial.author}</span>
          </div>
        </motion.section>

        {/* Simulated Footer */}
        <div className="border-t border-border/30 py-10 bg-card/20">
          <div className="container mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accent }} />
              <span className="font-display font-bold">{site.name}</span>
            </div>
            <p className="text-xs text-muted-foreground">This is a concept design — not a real business website.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExampleSite;
