import { motion } from "framer-motion";
import { Check, ArrowRight, Users } from "lucide-react";
import AnimatedButton from "./AnimatedButton";
import InteractiveCard from "./InteractiveCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

/* Anchoring: higher price first so the second feels like a deal */
const oneTimePackages = [
  {
    name: "Business Website",
    price: "$899",
    period: "one-time",
    anchor: null,
    description: "For businesses that want to stand out and convert more visitors into customers.",
    features: ["Everything in Starter", "Up to 10 pages", "Enhanced design & layout", "Conversion-focused structure", "Speed & performance optimization", "5 revisions included"],
  },
  {
    name: "Starter Website",
    price: "$750",
    period: "one-time",
    anchor: "$899",
    description: "Perfect for small businesses that need a clean, professional online presence.",
    features: ["3-5 custom pages", "Mobile-friendly & responsive design", "Contact form or booking integration", "Basic SEO setup", "Fast turnaround", "1 revision included"],
    note: "Ideal for: barbers, gyms, landscapers, restaurants, contractors",
  },
];

/* Decoy effect: middle plan is the rational best choice */
const monthlyPlans = [
  {
    name: "Essential Care",
    price: "$99",
    period: "/mo",
    features: ["Secure hosting", "Website updates & maintenance", "Security monitoring", "Small text/image changes", "Uptime monitoring", "Monthly revisions"],
  },
  {
    name: "Growth Plan",
    price: "$199",
    period: "/mo",
    description: "Built for businesses that want steady growth online.",
    features: ["Everything in Essential Care", "Monthly SEO improvements", "Performance optimization", "Analytics & traffic insights", "Content updates (up to 5/mo)"],
    recommended: true,
  },
  {
    name: "Lead Generation",
    price: "$399",
    period: "/mo",
    description: "Best for businesses focused on increasing calls, bookings, and leads.",
    features: ["Everything in Growth", "Conversion optimization", "Local SEO strategy", "Landing pages for offers/services", "Lead tracking & optimization"],
  },
];

const PricingCard = ({ name, price, period, description, features, note, anchor, recommended }: {
  name: string; price: string; period: string; description?: string; features: string[]; note?: string; anchor?: string | null; recommended?: boolean;
}) => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <InteractiveCard glowColor={recommended ? "hsl(160, 100%, 45%)" : "hsl(45, 100%, 62%)"}>
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className={`relative rounded-lg p-7 flex flex-col h-full transition-all duration-500 ${
          recommended
            ? "bg-primary/5 border border-primary/25"
            : "bg-card/40 border border-border/30 hover:border-primary/15"
        }`}
      >
        {recommended && (
          <div className="absolute -top-3 left-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-[0.15em]">
            Best Value
          </div>
        )}

        <div className="mb-5">
          <h3 className="font-display text-lg font-bold mb-1.5">{name}</h3>
          {description && <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>}
        </div>

        <div className="mb-5">
          {anchor && (
            <span className="text-muted-foreground/50 line-through text-sm mr-2">{anchor}</span>
          )}
          <span className="font-display text-3xl font-black gradient-text">{price}</span>
          <span className="text-muted-foreground text-sm ml-1">{period}</span>
        </div>

        <ul className="space-y-2.5 mb-7 flex-1">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm">
              <Check className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        {note && <p className="text-xs text-muted-foreground/50 italic mb-5">{note}</p>}

        <AnimatedButton variant={recommended ? "hero" : "heroOutline"} size="lg" className="w-full" onClick={scrollToContact}>
          Get Started <ArrowRight className="w-4 h-4" />
        </AnimatedButton>
      </motion.div>
    </InteractiveCard>
  );
};

const PricingSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="editorial-line" />
            <span className="text-primary text-xs font-medium uppercase tracking-[0.3em]">Pricing</span>
            <div className="editorial-line" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Invest in results,
            <br />
            <span className="gradient-text">not promises</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-lg mx-auto">
            Transparent pricing. No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        {/* Social proof — bandwagon effect */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 mb-12 text-sm text-muted-foreground"
        >
          <Users className="w-4 h-4 text-primary/60" />
          <span>Trusted by local businesses across Westchester County</span>
        </motion.div>

        {/* One-Time — anchored pricing */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <h3 className="font-display text-xl font-bold">One-Time Build</h3>
          </div>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid md:grid-cols-2 gap-5 mb-20">
          {oneTimePackages.map((pkg) => <PricingCard key={pkg.name} {...pkg} />)}
        </motion.div>

        {/* Monthly — decoy pricing */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <h3 className="font-display text-xl font-bold">Monthly Management</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-6 max-w-md">
            Your website stays fast, secure, and updated — without you lifting a finger.
          </p>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid md:grid-cols-3 gap-5 mb-20">
          {monthlyPlans.map((plan) => <PricingCard key={plan.name} {...plan} />)}
        </motion.div>

        {/* Bundle — commitment + value framing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-lg overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/8 via-accent/4 to-primary/8" />
          <div className="absolute inset-0 border border-primary/15 rounded-lg" />

          <div className="relative p-10 md:p-12 text-center">
            <div className="mono-text text-[11px] text-primary/60 uppercase tracking-[0.3em] mb-3">Save $150+ annually</div>
            <h3 className="font-display text-2xl md:text-3xl font-black mb-3">Best Value Bundle</h3>
            <div className="font-display text-4xl md:text-5xl font-black gradient-text mb-2">
              $750 <span className="text-xl text-muted-foreground font-normal">setup</span> + $150
              <span className="text-xl text-muted-foreground font-normal">/month</span>
            </div>
            <p className="text-muted-foreground text-sm mb-8 max-w-md mx-auto">
              The fastest way to get online and stay optimized. Most clients choose this.
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8">
              {["Professional website", "Hosting & maintenance", "SEO optimization", "Cancel anytime"].map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="w-3.5 h-3.5 text-primary" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <AnimatedButton variant="hero" size="xl" onClick={scrollToContact}>
              Get Started <ArrowRight className="w-5 h-5" />
            </AnimatedButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
