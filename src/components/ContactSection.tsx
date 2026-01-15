import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import ContactForm from "./ContactForm";

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 hero-glow opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">GET IN TOUCH</span>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Ready to <span className="gradient-text">elevate</span> your online presence?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Let's discuss how I can help transform your business with a website that 
            truly converts visitors into customers.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <a 
                  href="tel:914-471-0267" 
                  className="flex items-center gap-4 group hover:text-primary transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">914-471-0267</p>
                  </div>
                </a>

                <a 
                  href="mailto:wyattswebsites@gmail.com" 
                  className="flex items-center gap-4 group hover:text-primary transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">wyattswebsites@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">Westchester County, NY</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Process Steps */}
            <div className="pt-8 border-t border-border/50">
              <h4 className="font-display text-lg font-semibold mb-6">How It Works</h4>
              <div className="space-y-4">
                {[
                  { num: "01", title: "Discovery", desc: "We discuss your vision and goals" },
                  { num: "02", title: "Design", desc: "I create your custom website" },
                  { num: "03", title: "Launch", desc: "Your site goes live and converts" },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <span className="font-display text-xl font-bold gradient-text">{step.num}</span>
                    <div>
                      <p className="font-medium">{step.title}</p>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
