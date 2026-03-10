import { motion } from "framer-motion";
import { ArrowUpRight, Award, Users, Target } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const AboutSection = () => {
  return (
    <section id="about" className="py-28 relative">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-primary/[0.03] blur-3xl" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-4">
              <div className="editorial-line" />
              <span className="text-primary text-xs font-medium uppercase tracking-[0.3em]">About</span>
            </motion.div>

            <motion.h2 variants={itemVariants} className="font-display text-4xl md:text-5xl font-black mb-6 tracking-tighter">
              About <span className="gradient-text">Us</span>
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-4 text-muted-foreground text-base leading-relaxed">
              <p>
                We're passionate about helping businesses of any size elevate their
                online presence through clean, modern websites.
              </p>
              <p>
                Using <span className="text-foreground font-medium">strategic design</span> and
                proven <span className="text-foreground font-medium">psychological principles</span>, we
                attract and convert customers for our clients.
              </p>
            </motion.div>

            <motion.button
              variants={itemVariants}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-8 group inline-flex items-center gap-3 text-foreground font-semibold hover:text-primary transition-colors duration-300"
              whileHover={{ x: 5 }}
            >
              <span className="w-10 h-px bg-primary group-hover:w-14 transition-all duration-300" />
              Let's work together
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>

            <motion.div variants={itemVariants} className="mt-10 flex flex-wrap gap-3">
              {[
                { icon: Users, label: "19K+ Followers" },
                { icon: Award, label: "Started at 13" },
                { icon: Target, label: "Results Driven" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -2, borderColor: "hsl(185 100% 50% / 0.3)" }}
                  className="flex items-center gap-2 px-3 py-2 rounded-md border border-border bg-card/40 transition-colors text-sm"
                >
                  <item.icon className="w-3.5 h-3.5 text-primary" />
                  <span className="font-medium text-sm">{item.label}</span>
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
