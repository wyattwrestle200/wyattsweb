import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedButton from "./AnimatedButton";
import HeroScene from "./HeroScene";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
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
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
            <div className="editorial-line" />
            <span className="text-xs font-medium text-primary uppercase tracking-[0.3em]">
              Web Design Studio
            </span>
          </motion.div>

          {/* Main Heading — oversized editorial type */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-[clamp(3rem,10vw,8rem)] font-black leading-[0.9] mb-8 tracking-tighter"
          >
            We craft
            <br />
            <span className="gradient-text">digital</span>{" "}
            <span className="text-muted-foreground font-light italic">presence</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-muted-foreground max-w-md mb-10 leading-relaxed"
          >
            Strategic websites engineered to capture attention 
            and convert visitors into customers.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-start gap-3 mb-20"
          >
            <AnimatedButton variant="hero" size="xl" onClick={scrollToContact} className="cta-hotspot">
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </AnimatedButton>
            <Link to="/portfolio">
              <AnimatedButton variant="heroOutline" size="xl">
                View Work
              </AnimatedButton>
            </Link>
          </motion.div>

          {/* Stats — horizontal editorial strip */}
          <motion.div
            variants={itemVariants}
            className="flex gap-0 border-t border-border/40"
          >
            {[
              { value: "19K+", label: "Followers" },
              { value: "2+", label: "Years" },
              { value: "100%", label: "Satisfaction" },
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
