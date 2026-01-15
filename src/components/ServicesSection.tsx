import { motion } from "framer-motion";
import { Globe, Palette, TrendingUp, Zap, Code, Smartphone } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Custom Web Design",
    description: "Unique, tailored websites designed from scratch to match your brand and attract your ideal customers.",
  },
  {
    icon: TrendingUp,
    title: "Conversion Optimization",
    description: "Strategic design using proven psychological principles to turn more visitors into paying customers.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Websites that look great and work flawlessly on every device—because most customers browse on mobile.",
  },
  {
    icon: Zap,
    title: "Fast Load Times",
    description: "Lightning-fast websites that keep visitors engaged and improve your search rankings.",
  },
  {
    icon: Palette,
    title: "Brand Identity",
    description: "Cohesive visual design that builds trust and makes your business memorable.",
  },
  {
    icon: Code,
    title: "Clean Development",
    description: "Modern, maintainable code that's easy to update as your business grows.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-3 block">
            Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            What I Offer
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Everything you need to establish a powerful online presence that drives real business results.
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
              <div className="h-full p-6 md:p-8 warm-card hover:shadow-lg transition-all duration-300 hover:border-accent/30">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary mb-3">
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
