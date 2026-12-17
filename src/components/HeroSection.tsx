import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Shield, Clock, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedButton from "./AnimatedButton";
import HeroScene from "./HeroScene";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <HeroScene />
      <div className="absolute inset-0 hero-glow z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent z-[1]" />

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Services badge */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
            <motion.div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5"
              animate={{ borderColor: ["hsl(160 100% 45% / 0.2)", "hsl(160 100% 45% / 0.4)", "hsl(160 100% 45% / 0.2)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[11px] font-medium text-primary tracking-wide">
                Websites · Social media · AI help
              </span>
            </motion.div>
          </motion.div>

          {/* Main Heading — Von Restorff: gradient word stands out */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-[clamp(2.8rem,9vw,7.5rem)] font-black leading-[0.88] mb-6 tracking-tighter"
          >
            Your website is
            <br />
            <span className="gradient-text">losing</span> you money
          </motion.h1>

          {/* Loss aversion framing — what they're missing */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed"
          >
            Every day without a modern website and an active social page, customers
            pick your competitors. I build websites, run social pages and set up simple
            AI tools for local businesses in Westchester.
          </motion.p>

          {/* CTA row — primary action visually dominant */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-start gap-3 mb-12"
          >
            <AnimatedButton variant="hero" size="xl" onClick={scrollToContact} className="cta-hotspot">
              Get Your Free Audit
              <ArrowRight className="w-5 h-5" />
            </AnimatedButton>
            <Link to="/portfolio">
              <AnimatedButton variant="heroOutline" size="xl">
                See Example Designs
              </AnimatedButton>
            </Link>
          </motion.div>

          {/* Trust signals — authority principle */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-6 mb-16"
          >
            {[
              { icon: Shield, text: "Free Preview, Pay Only If You Love It" },
              { icon: Clock, text: "48hr Response Time" },
              { icon: TrendingUp, text: "Based in Westchester, NY" },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2 text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 + i * 0.15 }}
              >
                <item.icon className="w-3.5 h-3.5 text-primary/70" />
                <span>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats — anchoring with big numbers */}
          <motion.div
            variants={itemVariants}
            className="flex gap-0 border-t border-border/40"
          >
            {[
              { value: "Web", label: "Design & Redesign" },
              { value: "Social", label: "Media Management" },
              { value: "AI", label: "Tools Setup" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="flex-1 py-6 pr-6 border-r border-border/40 last:border-r-0 group cursor-default"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <div className="font-display text-3xl md:text-4xl font-black gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-[0.25em] font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-9 rounded-full border border-primary/30 flex items-start justify-center pt-2"
        >
          <motion.div className="w-0.5 h-1.5 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
