import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight, Linkedin } from "lucide-react";
import ContactForm from "./ContactForm";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 hero-glow opacity-40" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="editorial-line" />
            <span className="text-primary text-xs font-medium uppercase tracking-[0.3em]">Contact</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-4 tracking-tighter">
            Let's <span className="gradient-text">talk</span>
          </h2>
          <p className="text-muted-foreground text-base">
            Ready to transform your online presence? Let's build something great together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-3">
              {[
                { icon: Phone, label: "Phone", value: "914-471-0267", href: "tel:914-471-0267" },
                { icon: Mail, label: "Email", value: "wyattswebsites@gmail.com", href: "mailto:wyattswebsites@gmail.com" },
                { icon: MapPin, label: "Location", value: "Westchester County, NY", href: undefined },
                { icon: Linkedin, label: "LinkedIn", value: "Wyatt Gierer", href: "https://www.linkedin.com/in/wyattjgierer" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 6, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group"
                >
                  {item.href ? (
                    <a href={item.href} className="flex items-center gap-4 p-4 rounded-lg border border-border/40 bg-card/30 hover:border-primary/20 transition-all duration-300">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-0.5">{item.label}</p>
                        <p className="font-semibold">{item.value}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 rounded-lg border border-border/40 bg-card/30">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-0.5">{item.label}</p>
                        <p className="font-semibold">{item.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="pt-6 border-t border-border/30">
              <h4 className="font-display text-lg font-bold mb-6 tracking-tight">Process</h4>
              <div className="space-y-5">
                {[
                  { num: "01", title: "Discovery", desc: "We discuss your vision and goals" },
                  { num: "02", title: "Design", desc: "I create your custom website" },
                  { num: "03", title: "Launch", desc: "Your site goes live and converts" },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <span className="font-display text-2xl font-black gradient-text leading-none">{step.num}</span>
                    <div>
                      <p className="font-semibold text-sm mb-0.5">{step.title}</p>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
