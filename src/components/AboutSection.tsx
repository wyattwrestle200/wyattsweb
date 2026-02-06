import { motion } from "framer-motion";
import { ArrowUpRight, Award, Users, Target, TrendingUp } from "lucide-react";
import wyattPhoto from "@/assets/wyatt-photo.jpeg";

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
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl" />
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="order-2 lg:order-1"
          >
            <motion.span variants={itemVariants} className="inline-flex items-center gap-2 text-primary font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              ABOUT ME
            </motion.span>
            <motion.h2 variants={itemVariants} className="font-display text-4xl md:text-5xl font-bold mb-6">
              Hey, I'm <span className="gradient-text">Wyatt Gierer</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                I'm a detail-oriented, driven, and hardworking senior at John Jay Cross River 
                High School. My goal is to help businesses of any size elevate their online 
                presence and exceed expectations.
              </p>
              <p>
                I design clean, consistent, and modern websites built to attract and convert 
                customers using <span className="text-foreground font-semibold">strategic design</span> and 
                proven <span className="text-foreground font-semibold">psychological principles</span>.
              </p>
              <p>
                Beyond web design, I've grown a social media account from{" "}
                <span className="gradient-text font-semibold">0 to 19,000 followers</span> in 
                just 2 years—demonstrating my understanding of what captures attention online.
              </p>
            </motion.div>

            <motion.button
              variants={itemVariants}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-8 group inline-flex items-center gap-2 text-primary font-semibold text-lg hover:gap-4 transition-all duration-300"
              whileHover={{ x: 5 }}
            >
              Let's work together
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>

            <motion.div variants={itemVariants} className="mt-12 flex flex-wrap gap-6">
              {[
                { icon: Users, label: "19K+ Followers" },
                { icon: Award, label: "Started at 13" },
                { icon: Target, label: "Results Driven" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border"
                >
                  <item.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative max-w-md mx-auto lg:ml-auto">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-3xl blur-2xl" />
              
              <motion.div 
                className="relative overflow-hidden rounded-2xl warm-glow"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src={wyattPhoto} 
                  alt="Wyatt Gierer" 
                  className="w-full h-auto object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-4 left-4 right-4 glass-card rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
                    <span className="text-sm font-medium">Available for new projects</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
