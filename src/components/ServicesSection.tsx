import { motion } from "framer-motion";
import { Globe, Palette, TrendingUp, Smartphone, Search, Zap, LucideIcon } from "lucide-react";
import InteractiveCard from "./InteractiveCard";

const services = [
  {
    icon: Globe,
    title: "Web Design",
    description: "Unique, branded websites built from the ground up to make an impact.",
    num: "01",
  },
  {
    icon: Palette,
    title: "UI/UX",
    description: "Intuitive interfaces with strategic layouts that drive action.",
    num: "02",
  },
  {
    icon: TrendingUp,
    title: "Conversion",
    description: "Data-driven decisions that turn visitors into paying customers.",
    num: "03",
  },
  {
    icon: Smartphone,
    title: "Responsive",
    description: "Pixel-perfect on every screen—desktop, tablet, and mobile.",
    num: "04",
  },
  {
    icon: Search,
    title: "SEO",
    description: "Built-in search optimization so you get found organically.",
    num: "05",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Lightning-fast speeds that keep visitors engaged longer.",
    num: "06",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20"
        >
          <div>
            <span className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">
              What I Do
            </span>
            <h2 className="font-display text-5xl md:text-6xl font-extrabold tracking-tight">
              Services
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md font-light">
            End-to-end web solutions designed to help your business dominate online.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/30 rounded-2xl overflow-hidden border border-border/30"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group"
            >
              <InteractiveCard>
                <motion.div 
                  className="h-full p-8 md:p-10 bg-card/50 hover:bg-card transition-all duration-500 relative overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="flex items-start justify-between mb-8">
                    <motion.div 
                      className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <service.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <span className="font-display text-4xl font-extrabold text-muted/30 group-hover:text-primary/20 transition-colors duration-300">
                      {service.num}
                    </span>
                  </div>
                  
                  <h3 className="font-display text-2xl font-bold mb-3 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed font-light">
                    {service.description}
                  </p>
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
