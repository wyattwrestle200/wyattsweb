import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedButton from "./AnimatedButton";
import TrustStrip from "./TrustStrip";

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden">
        {/* Subtle Background Pattern - 10% opacity with blur */}
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            filter: 'blur(0.5px)'
          }}
        />
        
        {/* Warm gradient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] hero-glow" />

        <div className="container mx-auto px-6 pt-28 md:pt-32 pb-16 md:pb-20 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Main Heading - Outcome focused, max 2 lines on mobile */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-primary"
            >
              Websites that convert{" "}
              <span className="gradient-text-accent">visitors into customers</span>
            </motion.h1>

            {/* Supporting line - benefit-focused for local businesses */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
            >
              Strategic, conversion-focused web design that helps local businesses 
              get more calls, bookings, and customers.
            </motion.p>

            {/* CTA Buttons - Primary + Secondary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              {/* Primary CTA - Low friction offer */}
              <AnimatedButton variant="hero" size="xl" onClick={scrollToContact}>
                <Calendar className="w-5 h-5" />
                Get a Free 15-min Website Audit
              </AnimatedButton>
              
              {/* Secondary CTA - Lower visual weight */}
              <Link to="/portfolio">
                <AnimatedButton variant="heroOutline" size="xl">
                  See My Work
                  <ArrowRight className="w-5 h-5" />
                </AnimatedButton>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/20 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-accent"
            />
          </div>
        </motion.div>
      </section>

      {/* Trust Strip - Immediately below hero */}
      <TrustStrip />
    </>
  );
};

export default HeroSection;
