import { motion } from "framer-motion";
import { Wrench, ShieldCheck, Clock, Car, CircleDollarSign, Award, Phone } from "lucide-react";
import autoHero from "@/assets/auto-hero.jpg";

const services = [
  { icon: Car, name: "Oil Changes & Tune-Ups", price: "From $39" },
  { icon: ShieldCheck, name: "Brake Inspection & Repair", price: "From $89" },
  { icon: Wrench, name: "Engine Diagnostics", price: "$59 flat" },
  { icon: Award, name: "NYS Inspections", price: "$37" },
  { icon: Clock, name: "Transmission Service", price: "From $149" },
  { icon: CircleDollarSign, name: "Tire Rotation & Balance", price: "From $49" },
];

const HudsonAutoSite = () => {
  return (
    <div className="font-sans">
      {/* Navbar */}
      <div className="bg-[hsl(199,30%,8%)] border-b border-[hsl(199,20%,14%)]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[hsl(199,70%,45%)] flex items-center justify-center">
              <Wrench className="w-4 h-4 text-[hsl(199,30%,8%)]" />
            </div>
            <div>
              <span className="font-bold text-[hsl(199,10%,88%)] text-sm block leading-none">HUDSON</span>
              <span className="text-[10px] text-[hsl(199,10%,50%)] tracking-[0.2em] uppercase">Auto Repair</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Services", "Pricing", "Reviews", "Hours"].map((item) => (
              <span key={item} className="text-sm text-[hsl(199,10%,50%)] cursor-default font-medium">{item}</span>
            ))}
            <span className="bg-[hsl(199,70%,45%)] text-white text-sm font-bold px-5 py-2.5 rounded cursor-default flex items-center gap-2">
              <Phone className="w-3 h-3" /> Call Us
            </span>
          </div>
        </div>
      </div>

      {/* Hero — split with image */}
      <section className="relative bg-[hsl(199,30%,6%)] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-[hsl(199,70%,45%)]" />
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-0 items-center">
          <div className="py-20 md:py-28 relative z-10">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[hsla(199,70%,45%,0.12)] mb-8">
              <ShieldCheck className="w-4 h-4 text-[hsl(199,70%,50%)]" />
              <span className="text-xs font-bold text-[hsl(199,70%,55%)] uppercase tracking-wider">ASE Certified</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="text-5xl md:text-6xl font-extrabold text-[hsl(199,10%,90%)] leading-tight mb-5">
              Hudson<br />
              <span className="text-[hsl(199,70%,50%)]">Auto Repair</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-[hsl(199,10%,55%)] text-lg max-w-lg mb-8 leading-relaxed">
              Full-service auto repair with transparent pricing. No surprises, just quality work you can trust.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-wrap gap-4">
              <span className="bg-[hsl(199,70%,45%)] text-white font-bold px-8 py-3 rounded cursor-default">Schedule Service</span>
              <span className="border border-[hsl(199,20%,20%)] text-[hsl(199,10%,60%)] font-semibold px-8 py-3 rounded cursor-default">Get Estimate</span>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="relative h-full min-h-[400px] hidden md:block">
            <img src={autoHero} alt="Professional auto repair shop" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(199,30%,6%)] via-[hsla(199,30%,6%,0.3)] to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <div className="bg-[hsl(199,25%,9%)] border-y border-[hsl(199,20%,13%)] py-5">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-14">
          {["Upfront Pricing", "Same-Day Service", "Loaner Vehicles", "2-Year Warranty"].map((p) => (
            <div key={p} className="flex items-center gap-2 text-sm text-[hsl(199,10%,55%)]">
              <div className="w-1.5 h-1.5 rounded-full bg-[hsl(199,70%,50%)]" />
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="py-24 bg-[hsl(199,30%,5%)]">
        <div className="container mx-auto px-6">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold text-[hsl(199,10%,88%)] mb-12 text-center">
            Our <span className="text-[hsl(199,70%,50%)]">Services</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {services.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 bg-[hsl(199,20%,8%)] border border-[hsl(199,20%,13%)] rounded-lg px-5 py-4 cursor-default hover:border-[hsla(199,70%,45%,0.3)] transition-colors"
              >
                <s.icon className="w-5 h-5 text-[hsl(199,70%,50%)] shrink-0" />
                <div className="flex-1">
                  <span className="text-sm font-semibold text-[hsl(199,10%,83%)]">{s.name}</span>
                </div>
                <span className="text-sm font-bold text-[hsl(199,70%,55%)] whitespace-nowrap">{s.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[hsl(199,30%,6%)] border-t border-[hsl(199,20%,11%)]">
        <div className="container mx-auto px-6 text-center max-w-xl">
          <p className="text-xl text-[hsl(199,10%,70%)] italic leading-relaxed mb-4">
            "Finally found a mechanic I trust. They showed me exactly what was wrong and didn't try to upsell me."
          </p>
          <span className="text-sm text-[hsl(199,70%,55%)] font-semibold">— Tom R., Kingston</span>
        </div>
      </section>
    </div>
  );
};

export default HudsonAutoSite;
