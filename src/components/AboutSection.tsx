import { motion } from "framer-motion";
import { ArrowUpRight, Award, Users, Target, Shield } from "lucide-react";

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
              Why businesses <span className="gradient-text">choose us</span>
            </motion.h2>

            {/* Authority + story — narrative transport */}
            <motion.div variants={itemVariants} className="space-y-4 text-muted-foreground text-base leading-relaxed">
              <p>
                Most web designers build what looks good. We build what <span className="text-foreground font-medium">works</span>.
                Every layout, color, and word is placed with intention — using proven psychological
                principles that guide visitors toward action.
              </p>
              <p>
                We started building at 13, grew a following to <span className="text-foreground font-medium">19,000+</span>,
                and learned firsthand what makes people click, trust, and buy online.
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

            {/* Trust badges — authority principle */}
            <motion.div variants={itemVariants} className="mt-10 flex flex-wrap gap-3">
              {[
                { icon: Users, label: "19K+ Followers" },
                { icon: Award, label: "Started at 13" },
                { icon: Target, label: "Results Driven" },
                { icon: Shield, label: "100% Guarantee" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -2, borderColor: "hsl(160 100% 45% / 0.3)" }}
                  className="flex items-center gap-2 px-3 py-2 rounded-md border border-border bg-card/40 transition-colors text-sm"
                >
                  <item.icon className="w-3.5 h-3.5 text-primary" />
                  <span className="font-medium text-sm">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side — social proof numbers with anchoring */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {[
              { number: "3x", label: "Average increase in leads", detail: "Compared to their old website" },
              { number: "<2s", label: "Page load times", detail: "Faster than 95% of competitor sites" },
              { number: "100%", label: "Client satisfaction rate", detail: "We don't stop until you're thrilled" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="p-6 rounded-lg border border-border/30 bg-card/30 hover:border-primary/15 transition-colors duration-300 group"
              >
                <div className="font-display text-4xl font-black gradient-text mb-1">{stat.number}</div>
                <div className="font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.detail}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
