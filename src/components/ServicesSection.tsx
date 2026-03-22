import { motion } from "framer-motion";
import { Globe, Palette, TrendingUp, Smartphone, Search, Zap, ArrowUpRight } from "lucide-react";
import InteractiveCard from "./InteractiveCard";

const services = [
  { icon: Globe, title: "Web Design", description: "Custom websites engineered to convert visitors into paying customers — not just look pretty.", num: "01" },
  { icon: Palette, title: "UI/UX Strategy", description: "Layouts backed by psychology research — guiding eyes exactly where they need to go.", num: "02" },
  { icon: TrendingUp, title: "Conversion Rate", description: "Data-driven tweaks that have increased client leads by an average of 3x.", num: "03" },
  { icon: Smartphone, title: "Responsive Build", description: "60% of your traffic is mobile. We make every pixel count on every screen.", num: "04" },
  { icon: Search, title: "SEO Foundation", description: "Built-in optimization so Google sends you free customers on autopilot.", num: "05" },
  { icon: Zap, title: "Speed & Performance", description: "Sub-2-second load times. Because every extra second costs you 7% in conversions.", num: "06" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="editorial-line" />
              <span className="text-primary text-xs font-medium uppercase tracking-[0.3em]">What We Do</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter">
              Not just websites.
              <br />
              <span className="gradient-text">Revenue machines.</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-base max-w-sm">
            Every decision is backed by data and psychology. Here's how we turn clicks into customers.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-border/20 rounded-lg overflow-hidden"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants} className="group">
              <InteractiveCard>
                <motion.div
                  className="h-full p-8 bg-card/60 hover:bg-card transition-all duration-500 relative overflow-hidden"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex items-start justify-between mb-6">
                    <motion.div
                      className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <service.icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <span className="font-display text-3xl font-black text-border/60 group-hover:text-primary/15 transition-colors duration-300 mono-text">
                      {service.num}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold mb-2 tracking-tight group-hover:text-foreground transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors duration-300" />
                </motion.div>
              </InteractiveCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
