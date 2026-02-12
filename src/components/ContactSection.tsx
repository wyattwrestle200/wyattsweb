import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight, Linkedin } from "lucide-react";
import ContactForm from "./ContactForm";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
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

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 hero-glow opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-20"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">
            Contact
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Let's <span className="gradient-text">talk</span>
          </h2>
          <p className="text-muted-foreground text-lg font-light">
            Ready to transform your online presence? Let's build something great together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 max-w-5xl">
          {/* Left: Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-10"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              {[
                { icon: Phone, label: "Phone", value: "914-471-0267", href: "tel:914-471-0267" },
                { icon: Mail, label: "Email", value: "wyattswebsites@gmail.com", href: "mailto:wyattswebsites@gmail.com" },
                { icon: MapPin, label: "Location", value: "Westchester County, NY", href: undefined },
                { icon: Linkedin, label: "LinkedIn", value: "Wyatt Gierer", href: "https://www.linkedin.com/in/wyattjgierer" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group"
                >
                  {item.href ? (
                    <a href={item.href} className="flex items-center gap-5 p-5 rounded-xl border border-border/50 bg-card/30 hover:border-primary/30 transition-all duration-300">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-0.5">{item.label}</p>
                        <p className="font-semibold text-lg">{item.value}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-5 p-5 rounded-xl border border-border/50 bg-card/30">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-0.5">{item.label}</p>
                        <p className="font-semibold text-lg">{item.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="pt-8 border-t border-border/30">
              <h4 className="font-display text-xl font-bold mb-8 tracking-tight">Process</h4>
              <div className="space-y-6">
                {[
                  { num: "01", title: "Discovery", desc: "We discuss your vision and goals" },
                  { num: "02", title: "Design", desc: "I create your custom website" },
                  { num: "03", title: "Launch", desc: "Your site goes live and converts" },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-5">
                    <span className="font-display text-3xl font-extrabold gradient-text leading-none">{step.num}</span>
                    <div>
                      <p className="font-semibold mb-0.5">{step.title}</p>
                      <p className="text-sm text-muted-foreground font-light">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
