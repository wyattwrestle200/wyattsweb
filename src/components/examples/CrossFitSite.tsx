import { motion } from "framer-motion";
import { Flame, Dumbbell, Users, Timer, Trophy, Zap, ArrowRight } from "lucide-react";
import crossfitHero from "@/assets/crossfit-hero.jpg";

const schedule = [
  { time: "6:00 AM", name: "Morning Grind", type: "CrossFit", spots: "3 left" },
  { time: "9:00 AM", name: "Open Gym", type: "All Levels", spots: "Open" },
  { time: "12:00 PM", name: "Lunch WOD", type: "HIIT", spots: "5 left" },
  { time: "5:30 PM", name: "Peak Hour", type: "CrossFit", spots: "2 left" },
  { time: "7:00 PM", name: "Olympic Lifting", type: "Strength", spots: "6 left" },
];

const CrossFitSite = () => {
  return (
    <div className="font-sans">
      {/* Navbar */}
      <div className="bg-[hsl(150,30%,5%)] border-b border-[hsl(150,20%,12%)]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-[hsl(150,84%,39%)]" />
            <span className="font-black text-lg uppercase tracking-wider text-[hsl(150,10%,90%)]">CFHV</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Programs", "Schedule", "Coaches", "Pricing"].map((item) => (
              <span key={item} className="text-sm text-[hsl(150,10%,50%)] cursor-default uppercase tracking-wider font-medium">{item}</span>
            ))}
            <span className="bg-[hsl(150,84%,39%)] text-[hsl(150,30%,5%)] text-sm font-black px-6 py-2.5 cursor-default uppercase tracking-wider">
              Join Now
            </span>
          </div>
        </div>
      </div>

      {/* Hero — full bleed image with content overlay */}
      <section className="relative h-[75vh] min-h-[550px] overflow-hidden">
        <img src={crossfitHero} alt="CrossFit athletes training" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(150,30%,4%)] via-[hsla(150,30%,4%,0.7)] to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[hsl(150,84%,39%)] via-[hsla(150,84%,39%,0.5)] to-transparent" />
        <div className="container mx-auto px-6 relative z-10 h-full flex items-center">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 mb-8">
              <Zap className="w-4 h-4 text-[hsl(150,84%,39%)]" />
              <span className="text-xs font-bold text-[hsl(150,84%,45%)] uppercase tracking-[0.3em]">CrossFit Hudson Valley</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="text-6xl md:text-8xl font-black uppercase text-[hsl(150,10%,95%)] leading-[0.95] mb-6 tracking-tight">
              Train<br />
              <span className="text-[hsl(150,84%,39%)]">Together</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-[hsl(150,10%,65%)] text-lg max-w-lg mb-10 leading-relaxed">
              High-intensity training in a supportive community. Beginners to competitors — we'll push you to your peak.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="flex flex-wrap gap-4">
              <span className="bg-[hsl(150,84%,39%)] text-[hsl(150,30%,5%)] font-black px-8 py-3.5 cursor-default uppercase tracking-wider flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </span>
              <span className="border-2 border-[hsl(150,30%,18%)] text-[hsl(150,10%,65%)] font-bold px-8 py-3.5 cursor-default uppercase tracking-wider">
                View Classes
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="bg-[hsl(150,84%,39%)] py-5">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Users, val: "200+", label: "Members" },
            { icon: Trophy, val: "15", label: "Competitions Won" },
            { icon: Dumbbell, val: "6", label: "Certified Coaches" },
            { icon: Timer, val: "30+", label: "Weekly Classes" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <s.icon className="w-5 h-5 text-[hsl(150,30%,10%)]" />
              <div>
                <div className="font-black text-lg text-[hsl(150,30%,5%)]">{s.val}</div>
                <div className="text-xs text-[hsl(150,30%,15%)] font-medium">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule */}
      <section className="py-24 bg-[hsl(150,25%,5%)]">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase text-[hsl(150,10%,90%)] tracking-tight">
              Today's <span className="text-[hsl(150,84%,39%)]">Schedule</span>
            </h2>
          </motion.div>
          <div className="space-y-2">
            {schedule.map((cls, i) => (
              <motion.div
                key={cls.time}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between bg-[hsl(150,20%,8%)] border border-[hsl(150,20%,13%)] rounded-lg px-5 py-4 cursor-default hover:border-[hsla(150,84%,39%,0.3)] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-sm font-mono text-[hsl(150,84%,45%)] w-16">{cls.time}</span>
                  <div>
                    <span className="font-bold text-[hsl(150,10%,85%)]">{cls.name}</span>
                    <span className="text-xs text-[hsl(150,10%,45%)] ml-2">{cls.type}</span>
                  </div>
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${
                  cls.spots === "Open" ? "text-[hsl(150,84%,45%)]" : "text-[hsl(30,70%,55%)]"
                }`}>{cls.spots}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[hsl(150,30%,4%)] border-t border-[hsl(150,20%,10%)]">
        <div className="container mx-auto px-6 text-center max-w-xl">
          <p className="text-xl text-[hsl(150,10%,70%)] italic leading-relaxed mb-4">
            "I've been a member for 2 years and I'm in the best shape of my life. The coaches here actually care."
          </p>
          <span className="text-sm text-[hsl(150,84%,45%)] font-bold">— Mike D., Newburgh</span>
        </div>
      </section>
    </div>
  );
};

export default CrossFitSite;
