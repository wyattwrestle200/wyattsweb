import { motion } from "framer-motion";
import { Globe, Palette, TrendingUp, Zap, Code, Smartphone } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Custom Web Design",
    description: "Unique, tailored websites designed from scratch to match your brand identity and business goals.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design that creates intuitive experiences and keeps visitors engaged.",
  },
  {
    icon: TrendingUp,
    title: "Conversion Optimization",
    description: "Strategic design using proven psychological principles to turn visitors into customers.",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Clean, fast, and responsive code that performs flawlessly across all devices.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Websites optimized for mobile devices to capture the growing mobile audience.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast load times that improve user experience and search rankings.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">SERVICES</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive web solutions designed to help your business thrive in the digital landscape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-8 rounded-2xl card-gradient border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-[0_0_40px_hsl(199_89%_48%/0.1)]">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
