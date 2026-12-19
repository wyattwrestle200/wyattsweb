import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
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

const oneTimePackages = [
  {
    name: "Starter Website",
    price: "$399",
    period: "one-time",
    anchor: null,
    description: "A clean, professional site for businesses that need to get online.",
    features: ["3-5 custom pages", "Looks great on phones", "Contact form or booking link", "Basic SEO and Google setup", "Connected to your own domain", "2 rounds of changes"],
    note: "Most freelancers charge $1,000+ for this. Good for barbers, gyms, landscapers, restaurants, contractors.",
  },
  {
    name: "Business Website",
    price: "$499",
    period: "one-time",
    anchor: null,
    description: "A bigger site for businesses that want to stand out and get more calls.",
    features: ["Everything in Starter", "Up to 8 pages", "Custom design and layout", "Built to turn visitors into calls", "Speed optimization", "First month of Website Care free", "4 rounds of changes"],
  },
  {
    name: "AI Assistant Setup",
    price: "$199",
    period: "one-time",
    anchor: null,
    description: "Save hours every week. I set up simple AI tools and show you and your staff how to use them.",
    features: ["Website chat that answers common customer questions", "AI help writing emails, replies and posts", "Online booking or quote requests", "Hands-on training for you and your staff", "2 weeks of follow-up support"],
    note: "Agencies often charge $1,500+ for setup. No tech skills needed.",
  },
];

const monthlyPlans = [
  {
    name: "Website Care",
    price: "$39",
    period: "/mo",
    description: "Your site stays online, secure and up to date.",
    features: ["Hosting", "Updates and security checks", "Small text and photo changes", "Monthly check-in"],
  },
  {
    name: "Social Media",
    price: "$149",
    period: "/mo",
    description: "Your Instagram and Facebook stay active without you thinking about it.",
    features: ["2 platforms", "12 posts a month", "Captions and scheduling", "Short-form video editing", "Monthly results report"],
    recommended: true,
  },
];

const askPlans = [
  {
    name: "Missed-Call Text-Back",
    price: "$149",
    period: "setup + $39/mo",
    note: "The texting app runs about $21/mo, paid to it directly. Cancel anytime.",
    description: "Every missed call gets a friendly text back within a minute, so callers book with you instead of the next business.",
    features: ["Works with your current phone number", "Text includes your booking link", "Answers common questions", "Texting registration handled for you", "Replies show up in one simple app"],
  },
  {
    name: "Google Review Help",
    price: "$99",
    period: "setup + $49/mo",
    note: "Cancel anytime.",
    description: "More reviews from happy customers, and a reply to every review.",
    features: ["Review link and QR code for your counter", "Ready-to-send review request message", "Replies written for every new review", "You approve replies to bad reviews", "Monthly check of your Google listing"],
  },
];

const PricingCard = ({ name, price, period, description, features, note, anchor, recommended, cta }: {
  name: string; price: string; period: string; description?: string; features: string[]; note?: string; anchor?: string | null; recommended?: boolean; cta?: string;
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
            New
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
          {cta ?? "Get Started"} <ArrowRight className="w-4 h-4" />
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
            Simple pricing,
            <br />
            <span className="gradient-text">no surprises</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-lg mx-auto">
            Free homepage preview before you pay anything. Don't love it? You owe nothing. Monthly plans can be canceled anytime.
          </p>
        </motion.div>

        {/* One-time builds */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <h3 className="font-display text-xl font-bold">One-Time Projects</h3>
          </div>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {oneTimePackages.map((pkg) => <PricingCard key={pkg.name} {...pkg} />)}
        </motion.div>

        {/* Monthly plans */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <h3 className="font-display text-xl font-bold">Monthly Plans</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-6 max-w-md">
            Keep your website and social pages running while you run your business.
          </p>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid md:grid-cols-2 gap-5 mb-20">
          {monthlyPlans.map((plan) => <PricingCard key={plan.name} {...plan} />)}
        </motion.div>

        {/* Missed calls + reviews */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <h3 className="font-display text-xl font-bold">Never Miss a Customer</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-6 max-w-md">
            Simple AI help that wins back missed calls and gets you more Google reviews. Get both for $199 setup + $79/mo.
          </p>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid md:grid-cols-2 gap-5 mb-20">
          {askPlans.map((plan) => <PricingCard key={plan.name} {...plan} />)}
        </motion.div>

        {/* Website + social bundle */}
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
            <div className="mono-text text-[11px] text-primary/60 uppercase tracking-[0.3em] mb-3">Website + Social</div>
            <h3 className="font-display text-2xl md:text-3xl font-black mb-3">The Full Package</h3>
            <div className="font-display text-4xl md:text-5xl font-black gradient-text mb-2">
              $399 <span className="text-xl text-muted-foreground font-normal">setup</span> + $179
              <span className="text-xl text-muted-foreground font-normal">/month</span>
            </div>
            <p className="text-muted-foreground text-sm mb-8 max-w-md mx-auto">
              A Starter Website plus Website Care and Social Media, for less than buying them separately.
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8">
              {["Starter Website", "Hosting & updates", "12 social posts a month", "Cancel anytime"].map((feature) => (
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
