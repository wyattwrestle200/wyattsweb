import { motion } from "framer-motion";
import { CakeSlice, Clock, MapPin, Star, ShoppingBag, Heart } from "lucide-react";

const specials = [
  { name: "Sourdough Loaf", price: "$8", badge: "Bestseller", desc: "24-hour fermented, crispy crust" },
  { name: "Almond Croissant", price: "$5", badge: "Morning Fave", desc: "Buttery layers, toasted almonds" },
  { name: "Blueberry Muffins (4pk)", price: "$10", badge: "Fresh Daily", desc: "Bursting with wild blueberries" },
  { name: "Celebration Cake", price: "from $45", badge: "Custom", desc: "Designed for your special day" },
];

const CornerBakerySite = () => {
  return (
    <div className="font-sans">
      {/* Navbar — playful, warm */}
      <div className="bg-[hsl(330,25%,8%)] border-b border-[hsl(330,15%,15%)]">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CakeSlice className="w-5 h-5 text-[hsl(330,60%,65%)]" />
            <span className="font-bold text-lg text-[hsl(330,20%,88%)]">The Corner Bakery</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Menu", "Order", "Catering", "About"].map((item) => (
              <span key={item} className="text-sm text-[hsl(330,10%,50%)] cursor-default">{item}</span>
            ))}
            <span className="bg-[hsl(330,55%,55%)] text-white text-sm font-semibold px-5 py-2.5 rounded-full cursor-default flex items-center gap-2">
              <ShoppingBag className="w-3 h-3" /> Order Online
            </span>
          </div>
        </div>
      </div>

      {/* Hero — warm, inviting, whimsical */}
      <section className="relative py-32 md:py-44 bg-[hsl(330,25%,5%)] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-[300px] h-[300px] rounded-full bg-[hsl(330,55%,45%/0.07)] blur-[120px]" />
          <div className="absolute bottom-10 right-1/3 w-[250px] h-[250px] rounded-full bg-[hsl(35,60%,50%/0.05)] blur-[100px]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[hsl(330,55%,55%/0.12)] border border-[hsl(330,40%,30%)]">
              <Heart className="w-3 h-3 text-[hsl(330,55%,60%)] fill-[hsl(330,55%,60%)]" />
              <span className="text-xs text-[hsl(330,40%,65%)] font-medium tracking-wide">Baked with love since 2015</span>
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="text-5xl md:text-7xl font-extrabold text-[hsl(330,20%,90%)] mb-5 leading-tight">
            Baked From Scratch<br />
            <span className="text-[hsl(330,55%,60%)]">Every Morning</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-[hsl(330,10%,55%)] text-lg font-light leading-relaxed max-w-lg mx-auto mb-10">
            Artisan breads, decadent pastries, and custom cakes made with locally sourced ingredients.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex flex-wrap gap-4 justify-center">
            <span className="bg-[hsl(330,55%,55%)] text-white font-semibold px-8 py-3.5 rounded-full cursor-default">Order Today's Fresh</span>
            <span className="border border-[hsl(330,30%,25%)] text-[hsl(330,30%,65%)] font-medium px-8 py-3.5 rounded-full cursor-default">Custom Cakes</span>
          </motion.div>
        </div>
      </section>

      {/* Info bar */}
      <div className="bg-[hsl(330,20%,10%)] border-y border-[hsl(330,15%,15%)] py-4">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-14">
          {[
            { icon: Clock, text: "Open 6AM–3PM Daily" },
            { icon: MapPin, text: "18 Oak Street, Hudson" },
            { icon: Star, text: "4.8★ (187 reviews)" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-sm text-[hsl(330,10%,50%)]">
              <item.icon className="w-4 h-4 text-[hsl(330,55%,55%)]" />
              {item.text}
            </div>
          ))}
        </div>
      </div>

      {/* Today's Specials — card grid with badges */}
      <section className="py-24 bg-[hsl(330,22%,5%)]">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(330,20%,88%)]">
              Today's <span className="text-[hsl(330,55%,60%)]">Fresh Bakes</span>
            </h2>
            <p className="text-sm text-[hsl(330,10%,45%)] mt-2 font-light">Everything made this morning</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-4">
            {specials.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[hsl(330,18%,9%)] border border-[hsl(330,15%,16%)] rounded-2xl p-6 cursor-default hover:border-[hsl(330,40%,40%/0.3)] transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-3 right-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[hsl(330,55%,60%)] bg-[hsl(330,55%,55%/0.12)] px-2.5 py-1 rounded-full">{item.badge}</span>
                </div>
                <h3 className="font-bold text-[hsl(330,20%,85%)] text-lg mb-1">{item.name}</h3>
                <p className="text-sm text-[hsl(330,10%,48%)] font-light mb-3">{item.desc}</p>
                <span className="text-xl font-bold text-[hsl(330,55%,60%)]">{item.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[hsl(330,25%,6%)] border-t border-[hsl(330,15%,13%)]">
        <div className="container mx-auto px-6 text-center max-w-xl">
          <p className="text-xl text-[hsl(330,15%,70%)] italic leading-relaxed mb-4">
            "Their sourdough bread is heavenly. We drive 30 minutes just to get it every weekend."
          </p>
          <span className="text-sm text-[hsl(330,55%,60%)] font-medium">— Amy & Chris K.</span>
        </div>
      </section>
    </div>
  );
};

export default CornerBakerySite;
