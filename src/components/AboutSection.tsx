import { motion } from "framer-motion";
import { ArrowUpRight, Award, Users, Target, TrendingUp } from "lucide-react";
import wyattPhoto from "@/assets/wyatt-photo.jpeg";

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
            className="order-2 lg:order-1"
          >
            <motion.span variants={itemVariants} className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">
              About
            </motion.span>
            <motion.h2 variants={itemVariants} className="font-display text-5xl md:text-6xl font-extrabold mb-8 tracking-tight">
              Wyatt<br />
              <span className="gradient-text">Gierer</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="space-y-5 text-muted-foreground text-lg leading-relaxed font-light">
              <p>
                Detail-oriented senior at John Jay Cross River High School, 
                passionate about helping businesses of any size elevate their 
                online presence.
              </p>
              <p>
                I design clean, modern websites using{" "}
                <span className="text-foreground font-medium">strategic design</span> and 
                proven <span className="text-foreground font-medium">psychological principles</span> to 
                attract and convert customers.
              </p>
              <p>
                Grew a social media account from{" "}
                <span className="gradient-text font-semibold">0 to 19K followers</span> in 
                2 years — proof I understand what captures attention.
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

          {/* Right Column - Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative order-1 lg:order-2"
            style={{ perspective: "1200px" }}
          >
            <div className="relative max-w-md mx-auto lg:ml-auto">
              <div className="absolute -inset-6 bg-gradient-to-br from-primary/15 via-accent/5 to-transparent rounded-3xl blur-2xl" />
              
              <motion.div 
                className="relative overflow-hidden rounded-2xl"
                whileHover={{ scale: 1.02, rotateY: 3 }}
                transition={{ duration: 0.4 }}
              >
                <img 
                  src={wyattPhoto} 
                  alt="Wyatt Gierer" 
                  className="w-full h-auto object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="absolute bottom-4 left-4 right-4 glass-card rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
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
