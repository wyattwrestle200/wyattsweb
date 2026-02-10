import { motion } from "framer-motion";
import { Sparkles, Heart, Leaf, Gift, Clock } from "lucide-react";

const treatments = [
  { name: "Hot Stone Massage", price: "$120", duration: "90 min", desc: "Heated basalt stones melt tension" },
  { name: "Aromatherapy Facial", price: "$95", duration: "60 min", desc: "Organic botanicals restore glow" },
  { name: "Deep Tissue Therapy", price: "$110", duration: "75 min", desc: "Targeted relief for chronic pain" },
  { name: "Couples Retreat", price: "$250", duration: "120 min", desc: "Side-by-side luxury experience" },
];

const SerenitySite = () => {
  return (
    <div className="font-sans">
      {/* Navbar — soft, luxurious */}
      <div className="bg-[hsl(270,20%,8%)] border-b border-[hsl(270,15%,15%)]">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[hsl(270,60%,70%)]" />
            <span className="text-xl font-light tracking-[0.15em] text-[hsl(270,20%,85%)]">SERENITY</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Treatments", "Packages", "Gift Cards", "About"].map((item) => (
              <span key={item} className="text-sm text-[hsl(270,10%,50%)] cursor-default tracking-wide font-light">{item}</span>
            ))}
            <span className="bg-gradient-to-r from-[hsl(270,50%,55%)] to-[hsl(300,40%,55%)] text-white text-sm font-medium px-6 py-2.5 rounded-full cursor-default">
              Book Now
            </span>
          </div>
        </div>
      </div>

      {/* Hero — dreamy, ethereal */}
      <section className="relative py-36 md:py-52 bg-[hsl(270,25%,5%)] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-[hsl(270,50%,40%/0.08)] blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[hsl(300,40%,40%/0.06)] blur-[120px]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[hsl(270,50%,60%)] to-transparent mx-auto mb-6" />
            <span className="text-[hsl(270,50%,65%)] text-sm tracking-[0.4em] uppercase font-light">Spa & Wellness</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }} className="text-5xl md:text-7xl font-extralight text-[hsl(270,20%,90%)] mb-6 leading-tight tracking-wide">
            Your Escape<br /><span className="font-normal text-[hsl(270,50%,70%)]">Awaits</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-[hsl(270,10%,55%)] text-lg font-light leading-relaxed max-w-lg mx-auto mb-10">
            Luxury treatments designed to melt away stress and rejuvenate your body, mind, and spirit.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex flex-wrap gap-4 justify-center">
            <span className="bg-gradient-to-r from-[hsl(270,50%,55%)] to-[hsl(300,40%,55%)] text-white font-medium px-10 py-3.5 rounded-full cursor-default">Book Treatment</span>
            <span className="border border-[hsl(270,30%,25%)] text-[hsl(270,30%,65%)] font-light px-10 py-3.5 rounded-full cursor-default flex items-center gap-2">
              <Gift className="w-4 h-4" /> Gift Cards
            </span>
          </motion.div>
        </div>
      </section>

      {/* Treatments — elegant cards */}
      <section className="py-24 bg-[hsl(270,20%,6%)]">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <Leaf className="w-5 h-5 text-[hsl(270,50%,60%)] mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-light text-[hsl(270,20%,88%)] tracking-wide">
              Signature <span className="text-[hsl(270,50%,65%)]">Treatments</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5">
            {treatments.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-[hsl(270,20%,10%)] to-[hsl(270,20%,8%)] border border-[hsl(270,15%,16%)] rounded-2xl p-7 cursor-default hover:border-[hsl(270,40%,40%/0.3)] transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-medium text-[hsl(270,20%,85%)]">{t.name}</h3>
                  <span className="text-xl font-light text-[hsl(270,50%,65%)]">{t.price}</span>
                </div>
                <p className="text-sm text-[hsl(270,10%,50%)] mb-4 font-light">{t.desc}</p>
                <div className="flex items-center gap-2 text-xs text-[hsl(270,30%,50%)]">
                  <Clock className="w-3 h-3" />
                  <span>{t.duration}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 bg-[hsl(270,25%,5%)] border-t border-[hsl(270,15%,12%)]">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-10 md:gap-16">
            {["Steam Room", "Meditation Garden", "Herbal Tea Lounge", "Gift Boutique"].map((a) => (
              <div key={a} className="flex items-center gap-2 text-sm text-[hsl(270,10%,50%)] cursor-default">
                <Heart className="w-3 h-3 text-[hsl(270,50%,55%)]" />
                <span className="font-light tracking-wide">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[hsl(270,20%,7%)] border-t border-[hsl(270,15%,12%)]">
        <div className="container mx-auto px-6 text-center max-w-xl">
          <p className="text-xl text-[hsl(270,15%,70%)] italic leading-relaxed font-light mb-4">
            "The most peaceful two hours I've had all year. The staff is incredible and the ambiance is pure bliss."
          </p>
          <span className="text-sm text-[hsl(270,50%,60%)] font-medium">— Jennifer L.</span>
        </div>
      </section>
    </div>
  );
};

export default SerenitySite;
