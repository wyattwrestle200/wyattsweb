import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Calendar } from "lucide-react";
import ContactForm from "./ContactForm";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-3 block">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Ready to get more customers?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Let's discuss how a strategic website can help grow your local business.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-primary mb-6">Contact Information</h3>
              <div className="space-y-4">
                <a 
                  href="tel:914-471-0267" 
                  className="flex items-center gap-4 group p-4 warm-card hover:border-accent/30 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium text-primary">914-471-0267</p>
                  </div>
                </a>

                <a 
                  href="mailto:wyattswebsites@gmail.com" 
                  className="flex items-center gap-4 group p-4 warm-card hover:border-accent/30 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal/10 flex items-center justify-center group-hover:bg-teal/20 transition-colors">
                    <Mail className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium text-primary">wyattswebsites@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 warm-card">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-primary">Westchester County, NY</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Process Steps */}
            <div className="pt-6 border-t border-border">
              <h4 className="font-display text-lg font-semibold text-primary mb-5">Simple Process</h4>
              <div className="space-y-4">
                {[
                  { num: "01", title: "Free Audit", desc: "15-min call to review your current site" },
                  { num: "02", title: "Custom Proposal", desc: "Tailored plan for your business goals" },
                  { num: "03", title: "Design & Launch", desc: "Your new site live in 2-4 weeks" },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <span className="font-display text-xl font-bold text-accent">{step.num}</span>
                    <div>
                      <p className="font-semibold text-primary">{step.title}</p>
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
