import { motion } from "framer-motion";
import { ArrowUpRight, Award, Users, Target } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-primary/[0.04] blur-3xl" />
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span variants={itemVariants} className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">
              About
            </motion.span>
            <motion.h2 variants={itemVariants} className="font-display text-5xl md:text-6xl font-extrabold mb-8 tracking-tight">
              About<br />
              <span className="gradient-text">Us</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="space-y-5 text-muted-foreground text-lg leading-relaxed font-light">
              <p>
                We're passionate about helping businesses of any size elevate their 
                online presence through clean, modern websites.
              </p>
              <p>
                Using{" "}
                <span className="text-foreground font-medium">strategic design</span> and 
                proven <span className="text-foreground font-medium">psychological principles</span>, we 
                attract and convert customers for our clients.
              </p>
            </motion.div>

            <motion.button
              variants={itemVariants}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-10 group inline-flex items-center gap-3 text-foreground font-semibold text-lg hover:text-primary transition-colors duration-300"
              whileHover={{ x: 5 }}
            >
              <span className="w-12 h-px bg-primary group-hover:w-16 transition-all duration-300" />
              Let's work together
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>

            <motion.div variants={itemVariants} className="mt-14 flex flex-wrap gap-4">
              {[
                { icon: Users, label: "19K+ Followers" },
                { icon: Award, label: "Started at 13" },
                { icon: Target, label: "Results Driven" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -2, borderColor: "hsl(160 84% 39% / 0.3)" }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-border bg-card/50 transition-colors"
                >
                  <item.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
