import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Zap, ArrowRight } from "lucide-react";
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
      <div className="absolute inset-0 hero-glow opacity-60" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl" />
      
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
            GET IN TOUCH
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Ready to <span className="gradient-text">elevate</span> your online presence?
          </h2>
          <p className="text-muted-foreground text-lg">
            Let's discuss how I can help transform your business with a website that 
            truly converts visitors into customers.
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
            <motion.div variants={itemVariants}>
              <h3 className="font-display text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-5">
                <motion.a 
                  href="tel:914-471-0267" 
                  className="flex items-center gap-4 group p-4 rounded-xl bg-secondary/30 border border-border hover:border-primary/30 transition-all"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-semibold text-lg">914-471-0267</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>

                <motion.a 
                  href="mailto:wyattswebsites@gmail.com" 
                  className="flex items-center gap-4 group p-4 rounded-xl bg-secondary/30 border border-border hover:border-primary/30 transition-all"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold text-lg">wyattswebsites@gmail.com</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 border border-border">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold text-lg">Westchester County, NY</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-8 border-t border-border/50">
              <h4 className="font-display text-lg font-semibold mb-6">How It Works</h4>
              <div className="space-y-4">
                {[
                  { num: "01", title: "Discovery", desc: "We discuss your vision and goals" },
                  { num: "02", title: "Design", desc: "I create your custom website" },
                  { num: "03", title: "Launch", desc: "Your site goes live and converts" },
                ].map((step, index) => (
                  <motion.div 
                    key={step.num} 
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  >
                    <span className="font-display text-2xl font-bold gradient-text">{step.num}</span>
                    <div>
                      <p className="font-semibold">{step.title}</p>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
