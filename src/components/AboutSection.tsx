import { motion } from "framer-motion";
import { ArrowUpRight, Award, Users, Target } from "lucide-react";
import wyattPhoto from "@/assets/wyatt-photo.jpeg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Photo and Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Photo */}
              <div className="mb-6">
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img 
                    src={wyattPhoto} 
                    alt="Wyatt Gierer" 
                    className="w-full h-auto object-cover aspect-[4/5]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="warm-card p-4 text-center">
                  <Users className="w-5 h-5 text-accent mx-auto mb-2" />
                  <div className="font-display text-lg font-bold text-primary">19k+</div>
                  <div className="text-xs text-muted-foreground">Followers</div>
                </div>
                <div className="warm-card p-4 text-center">
                  <Award className="w-5 h-5 text-teal mx-auto mb-2" />
                  <div className="font-display text-lg font-bold text-primary">2+ yrs</div>
                  <div className="text-xs text-muted-foreground">Experience</div>
                </div>
                <div className="warm-card p-4 text-center">
                  <Target className="w-5 h-5 text-primary mx-auto mb-2" />
                  <div className="font-display text-lg font-bold text-primary">100%</div>
                  <div className="text-xs text-muted-foreground">Dedicated</div>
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

              <p>
                As a senior at John Jay Cross River High School in Westchester County, NY, 
                I bring fresh perspective and modern design sensibilities to every project.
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
