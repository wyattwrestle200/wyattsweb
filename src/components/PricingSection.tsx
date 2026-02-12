import { motion } from "framer-motion";
import { Check, Star, Zap, ArrowRight } from "lucide-react";
import AnimatedButton from "./AnimatedButton";
import InteractiveCard from "./InteractiveCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const oneTimePackages = [
  {
    name: "Starter Website",
    price: "$750",
    period: "one-time",
    description: "Perfect for small businesses that need a clean, professional online presence.",
    features: [
      "3–5 custom pages",
      "Mobile-friendly & responsive design",
      "Contact form or booking integration",
      "Basic SEO setup",
      "Fast turnaround",
      "1 revision included",
    ],
    note: "Ideal for: barbers, gyms, landscapers, restaurants, contractors, and service businesses.",
    popular: false,
  },
  {
    name: "Business Website",
    price: "$899",
    period: "one-time",
    description: "For businesses that want to stand out and convert more visitors into customers.",
    features: [
      "Everything in Starter",
      "Up to 10 pages",
      "Enhanced design & layout",
      "Conversion-focused structure",
      "Speed & performance optimization",
      "5 revisions included",
    ],
    popular: false,
  },
];

const monthlyPlans = [
  {
    name: "Essential Care",
    price: "$99",
    period: "/month",
    features: [
      "Secure hosting",
      "Website updates & maintenance",
      "Security monitoring",
      "Small text/image changes",
      "Uptime monitoring",
      "Monthly revisions",
    ],
    popular: false,
  },
  {
    name: "Growth Plan",
    price: "$199",
    period: "/month",
    description: "Built for businesses that want steady growth online.",
    features: [
      "Everything in Essential Care",
      "Monthly SEO improvements",
      "Performance optimization",
      "Analytics & traffic insights",
      "Content updates (up to 5 a month)",
    ],
    popular: true,
  },
  {
    name: "Lead Generation",
    price: "$399",
    period: "/month",
    description: "Best for businesses focused on increasing calls, bookings, and leads.",
    features: [
      "Everything in Growth",
      "Conversion optimization",
      "Local SEO strategy",
      "Landing pages for offers/services",
      "Lead tracking & optimization",
    ],
    popular: false,
  },
];

const PricingCard = ({
  name,
  price,
  period,
  description,
  features,
  note,
  popular,
}: {
  name: string;
  price: string;
  period: string;
  description?: string;
  features: string[];
  note?: string;
  popular: boolean;
}) => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <InteractiveCard glowColor={popular ? "hsl(160, 84%, 39%)" : "hsl(45, 93%, 58%)"}>
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className={`relative rounded-2xl p-8 flex flex-col h-full transition-all duration-500 ${
          popular
            ? "bg-primary/10 border-2 border-primary/40 shadow-[0_0_40px_hsl(160_84%_39%/0.15)]"
            : "bg-card/50 border border-border/30 hover:border-primary/20"
        }`}
      >
        {popular && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest">
            <Star className="w-3 h-3" /> Most Popular
          </div>
        )}

        <div className="mb-6">
          <h3 className="font-display text-xl font-bold mb-2">{name}</h3>
          {description && (
            <p className="text-muted-foreground text-sm font-light leading-relaxed">{description}</p>
          )}
        </div>

        <div className="mb-6">
          <span className="font-display text-4xl font-extrabold gradient-text">{price}</span>
          <span className="text-muted-foreground text-sm ml-1">{period}</span>
        </div>

        <ul className="space-y-3 mb-8 flex-1">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm">
              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        {note && (
          <p className="text-xs text-muted-foreground/70 italic mb-6">{note}</p>
        )}

        <AnimatedButton
          variant={popular ? "hero" : "heroOutline"}
          size="lg"
          className="w-full"
          onClick={scrollToContact}
        >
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
    <section id="pricing" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">
            Pricing
          </span>
          <h2 className="font-display text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Website Build{" "}
            <span className="gradient-text">Packages</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            Transparent pricing. No hidden fees. Just results.
          </p>
        </motion.div>

        {/* One-Time Packages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-8">
            <Zap className="w-5 h-5 text-primary" />
            <h3 className="font-display text-2xl font-bold">One-Time Build</h3>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-6 mb-24"
        >
          {oneTimePackages.map((pkg) => (
            <PricingCard key={pkg.name} {...pkg} />
          ))}
        </motion.div>

        {/* Monthly Plans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🔄</span>
            <h3 className="font-display text-2xl font-bold">Monthly Management</h3>
          </div>
          <p className="text-muted-foreground font-light mb-8 max-w-xl">
            Your website stays fast, secure, and updated — without you lifting a finger.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-6 mb-24"
        >
          {monthlyPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </motion.div>

        {/* Best Value Bundle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20" />
          <div className="absolute inset-0 border-2 border-primary/30 rounded-2xl" />

          <div className="relative p-10 md:p-14 text-center">
            
            <h3 className="font-display text-3xl md:text-4xl font-extrabold mb-4">
              Best Value Bundle
            </h3>
            <div className="font-display text-5xl md:text-6xl font-extrabold gradient-text mb-2">
              $750 <span className="text-2xl text-muted-foreground font-light">setup</span> + $150
              <span className="text-2xl text-muted-foreground font-light">/month</span>
            </div>
            <p className="text-muted-foreground font-light mb-8 max-w-lg mx-auto">
              This is the fastest way to get online and stay optimized.
            </p>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10">
              {[
                "Professional website",
                "Hosting, maintenance & updates",
                "SEO optimization",
                "Cancel anytime",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary" />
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
