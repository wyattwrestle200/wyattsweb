import { motion } from "framer-motion";
import { MapPin, Clock, Star, UtensilsCrossed } from "lucide-react";
import italianHero from "@/assets/italian-hero.jpg";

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
      {/* Navbar */}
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

      {/* Hero — full-width image with overlay */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img src={italianHero} alt="Bella's Italian dining" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(0,20%,6%)] via-[hsla(0,20%,6%,0.6)] to-[hsla(0,20%,6%,0.2)]" />
        <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-end pb-16">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-4">
            <span className="text-[hsl(35,60%,60%)] text-sm tracking-[0.4em] uppercase font-sans">Est. 1987 · Family Recipes · Three Generations</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-5xl md:text-7xl font-bold italic text-[hsl(35,50%,90%)] mb-6">
            Bella's Italian Kitchen
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-wrap gap-4 font-sans">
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

      {/* Menu section */}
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
                    <span className="text-[10px] uppercase tracking-wider text-[hsl(0,55%,55%)] bg-[hsla(0,55%,45%,0.12)] px-2 py-0.5 rounded font-sans font-medium">{item.tag}</span>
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
