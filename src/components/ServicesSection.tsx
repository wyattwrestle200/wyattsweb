import { motion } from "framer-motion";
import { Globe, Palette, TrendingUp, Smartphone, Search, Zap } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Custom Web Design",
    description: "Unique, eye-catching websites tailored to your brand identity and business goals.",
    highlight: true,
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Intuitive interfaces that guide users toward conversion with strategic layouts.",
    highlight: false,
  },
  {
    icon: TrendingUp,
    title: "Conversion Optimization",
    description: "Data-driven design decisions that turn visitors into paying customers.",
    highlight: true,
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Seamless experiences across all devices—desktop, tablet, and mobile.",
    highlight: false,
  },
  {
    icon: Search,
    title: "SEO Foundation",
    description: "Built-in SEO best practices to help your site rank and get discovered.",
    highlight: false,
  },
  {
    icon: Zap,
    title: "Performance Focus",
    description: "Lightning-fast loading speeds that keep visitors engaged and reduce bounce.",
    highlight: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-16"
        >
          <span className="inline-flex items-center gap-2 text-primary font-medium mb-4">
            <Zap className="w-4 h-4" />
            SERVICES
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive web solutions designed to help your business thrive in the digital landscape.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group"
            >
              <motion.div 
                className={`h-full p-8 rounded-2xl card-gradient border transition-all duration-300 ${
                  service.highlight 
                    ? 'border-primary/30 hover:border-primary/50 hover:shadow-[0_0_50px_hsl(199_89%_48%/0.1)]' 
                    : 'border-border hover:border-primary/20'
                }`}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                  service.highlight 
                    ? 'bg-gradient-to-br from-primary/20 to-accent/20' 
                    : 'bg-primary/10 group-hover:bg-primary/20'
                }`}>
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">
            Ready to transform your online presence?
          </p>
          <motion.button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:gap-3 transition-all"
            whileHover={{ scale: 1.05 }}
          >
            Let's discuss your project
            <Zap className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
