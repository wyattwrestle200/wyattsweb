import { motion } from "framer-motion";
import { ArrowUpRight, Award, Users, Target } from "lucide-react";
import wyattPhoto from "@/assets/wyatt-photo.jpeg";

const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative max-w-md mx-auto">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-3xl" />
              
              {/* Photo */}
              <div className="relative mb-8">
                <div className="relative overflow-hidden rounded-2xl">
                  <img 
                    src={wyattPhoto} 
                    alt="Wyatt Gierer" 
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </div>
              </div>

              {/* Stats cards */}
              <div className="relative glass-card rounded-3xl p-6 space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-xl bg-secondary/50">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold">19,000+</div>
                    <div className="text-xs text-muted-foreground">Social Media Followers</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-3 rounded-xl bg-secondary/50">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold">Started at 13</div>
                    <div className="text-xs text-muted-foreground">Years of Dedication</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-3 rounded-xl bg-secondary/50">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold">Driven</div>
                    <div className="text-xs text-muted-foreground">Detail-Oriented & Hardworking</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary font-medium mb-4 block">ABOUT ME</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Hey, I'm <span className="gradient-text">Wyatt Gierer</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                I'm a detail-oriented, driven, and hardworking senior at John Jay Cross River 
                High School. My goal is to help businesses of any size elevate their online 
                presence and exceed expectations.
              </p>
              
              <p>
                I design clean, consistent, and modern websites built to attract and convert 
                customers using strategic design and proven psychological principles.
              </p>
              
              <p>
                Beyond web design, I've grown a social media account from{" "}
                <span className="text-foreground font-semibold">0 to 19,000 followers</span> in 
                under two years, starting at age 13—demonstrating my understanding of branding, 
                audience growth, and digital engagement.
              </p>
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 mt-8 text-primary font-semibold hover:gap-3 transition-all"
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
