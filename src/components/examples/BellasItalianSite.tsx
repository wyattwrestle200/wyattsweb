import { motion } from "framer-motion";
import { MapPin, Clock, Star, UtensilsCrossed } from "lucide-react";

const menuItems = [
  { name: "Truffle Risotto", price: "$24", tag: "Chef's Pick" },
  { name: "Margherita Pizza", price: "$16", tag: "Classic" },
  { name: "Osso Buco", price: "$32", tag: "Signature" },
  { name: "Penne Arrabbiata", price: "$18", tag: "" },
  { name: "Caprese Salad", price: "$14", tag: "Fresh" },
  { name: "Tiramisu", price: "$12", tag: "Dessert" },
];

const BellasItalianSite = () => {
  return (
    <div className="font-serif">
      {/* Navbar — elegant, warm */}
      <div className="bg-[hsl(0,20%,8%)] border-b border-[hsl(0,15%,18%)]">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-center">
            <span className="text-2xl font-bold italic tracking-wide text-[hsl(35,60%,70%)]">Bella's</span>
            <span className="text-xs block text-[hsl(0,10%,50%)] tracking-[0.3em] uppercase">Italian Kitchen</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Menu", "Reservations", "Events", "About"].map((item) => (
              <span key={item} className="text-sm text-[hsl(0,10%,55%)] cursor-default font-sans tracking-wide">{item}</span>
            ))}
            <span className="bg-[hsl(0,55%,45%)] text-[hsl(0,20%,95%)] text-sm font-semibold px-5 py-2 rounded-full cursor-default font-sans">
              Reserve a Table
            </span>
          </div>
        </div>
      </div>

      {/* Hero — elegant with warm tones */}
      <section className="relative py-32 md:py-48 bg-[hsl(0,20%,6%)] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[hsl(0,55%,40%/0.06)] blur-[120px]" />
          <div className="absolute top-20 right-20 w-[200px] h-[200px] rounded-full bg-[hsl(35,60%,50%/0.05)] blur-[80px]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-6">
            <span className="text-[hsl(35,60%,60%)] text-sm tracking-[0.4em] uppercase font-sans">Est. 1987</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-5xl md:text-8xl font-bold italic text-[hsl(35,50%,85%)] mb-4 leading-tight">
            Taste the<br />Tradition
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="w-20 h-px bg-[hsl(0,55%,45%)] mx-auto my-8" />
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="text-[hsl(0,10%,55%)] text-lg max-w-md mx-auto leading-relaxed font-sans font-light">
            Handmade pasta, wood-fired pizza, and family recipes passed down for three generations.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-wrap gap-4 justify-center mt-10 font-sans">
            <span className="bg-[hsl(0,55%,45%)] text-[hsl(0,20%,95%)] font-semibold px-8 py-3 rounded-full cursor-default">View Menu</span>
            <span className="border border-[hsl(35,40%,30%)] text-[hsl(35,50%,70%)] font-medium px-8 py-3 rounded-full cursor-default">Make Reservation</span>
          </motion.div>
        </div>
      </section>

      {/* Info strip */}
      <div className="bg-[hsl(0,20%,10%)] border-y border-[hsl(0,15%,16%)] py-5">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16 font-sans">
          {[
            { icon: Clock, text: "Tue–Sun 5PM–10PM" },
            { icon: MapPin, text: "42 Main St, Hudson Valley" },
            { icon: Star, text: "4.9★ on Google (312 reviews)" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-sm text-[hsl(0,10%,55%)]">
              <item.icon className="w-4 h-4 text-[hsl(0,55%,50%)]" />
              {item.text}
            </div>
          ))}
        </div>
      </div>

      {/* Menu section — elegant list */}
      <section className="py-24 bg-[hsl(0,20%,6%)]">
        <div className="container mx-auto px-6 max-w-2xl">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
            <UtensilsCrossed className="w-6 h-6 text-[hsl(0,55%,50%)] mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold italic text-[hsl(35,50%,82%)] mb-2">Our Menu</h2>
            <p className="text-[hsl(0,10%,50%)] font-sans text-sm">Seasonal ingredients, timeless recipes</p>
          </motion.div>
          <div className="space-y-0">
            {menuItems.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between py-5 border-b border-[hsl(0,15%,14%)] cursor-default group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg text-[hsl(35,40%,80%)] group-hover:text-[hsl(35,50%,90%)] transition-colors font-sans">{item.name}</span>
                  {item.tag && (
                    <span className="text-[10px] uppercase tracking-wider text-[hsl(0,55%,55%)] bg-[hsl(0,55%,45%/0.12)] px-2 py-0.5 rounded font-sans font-medium">{item.tag}</span>
                  )}
                </div>
                <span className="text-[hsl(35,60%,65%)] font-semibold font-sans">{item.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[hsl(0,20%,8%)] border-t border-[hsl(0,15%,14%)]">
        <div className="container mx-auto px-6 text-center max-w-xl">
          <p className="text-xl italic text-[hsl(35,30%,70%)] leading-relaxed mb-4">
            "The best Italian food outside of Italy. We come here every Friday night — it's become our family tradition."
          </p>
          <span className="text-sm text-[hsl(0,55%,55%)] font-sans font-medium">— The Rossi Family</span>
        </div>
      </section>
    </div>
  );
};

export default BellasItalianSite;
