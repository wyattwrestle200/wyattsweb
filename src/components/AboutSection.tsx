import { motion } from "framer-motion";
import { ArrowUpRight, Award, Users, Target } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Main card */}
              <div className="warm-card p-6 md:p-8">
                <div className="space-y-5">
                  {/* Stats */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary">
                    <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-display text-xl font-bold text-primary">19,000+</div>
                      <div className="text-sm text-muted-foreground">Social Media Followers</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary">
                    <div className="w-11 h-11 rounded-lg bg-teal/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-teal" />
                    </div>
                    <div>
                      <div className="font-display text-xl font-bold text-primary">Started at 13</div>
                      <div className="text-sm text-muted-foreground">Years of Dedication</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary">
                    <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-display text-xl font-bold text-primary">Westchester, NY</div>
                      <div className="text-sm text-muted-foreground">Local Business Specialist</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-3 block">
              About Me
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              Hey, I'm Wyatt Gierer
            </h2>
            
            <div className="space-y-5 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                I'm a detail-oriented, results-driven web designer specializing in 
                helping local businesses establish a powerful online presence.
              </p>
              
              <p>
                I design clean, modern websites built to <span className="text-foreground font-medium">attract 
                and convert customers</span> using strategic design and proven psychological principles.
              </p>
              
              <p>
                Beyond web design, I've grown a social media account from{" "}
                <span className="text-accent font-semibold">0 to 19,000 followers</span> in 
                under two years—demonstrating my understanding of branding, 
                audience growth, and digital engagement.
              </p>
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 mt-8 text-accent font-semibold hover:gap-3 transition-all"
            >
              Let's work together
              <ArrowUpRight className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
