import { motion } from "framer-motion";
import { Phone, Clock, MapPin, Menu, Truck, Coffee, Sandwich, ChefHat } from "lucide-react";

const serif = { fontFamily: "'Fraunces', Georgia, serif" };

const specials = [
  { name: "The Station Master", desc: "Roast turkey, sharp cheddar, cranberry mayo, arugula on toasted sourdough", price: "12.50", hot: true },
  { name: "Harlem Line Hero", desc: "Prosciutto, sopressata, fresh mozz, roasted peppers, balsamic on a seeded hero", price: "13.95" },
  { name: "Morning Commuter", desc: "Two eggs, bacon or pork roll, American cheese on a hard roll", price: "7.25", hot: true },
  { name: "Garden Wrap", desc: "Hummus, cucumber, tomato, feta, greens in a spinach wrap", price: "10.75" },
  { name: "Chicken Cutlet Classic", desc: "Breaded cutlet, fresh mozz, tomato, basil, olive oil", price: "12.95", hot: true },
  { name: "Soup of the Day", desc: "Made here every morning. Ask what's in the pot", price: "6.50" },
];

const OldStoneDeliSite = () => {
  return (
    <div className="bg-[#f6efe2] text-[#2b1d14]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
      {/* Top bar */}
      <div className="bg-[#b3261e] text-[#fff4e4] text-xs md:text-sm">
        <div className="container mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Open today 6am to 3pm</span>
          <span className="flex items-center gap-2 font-semibold"><Phone className="w-3.5 h-3.5" /> Call ahead: (914) 555-0142</span>
        </div>
      </div>

      {/* Nav */}
      <div className="border-b-2 border-[#2b1d14]">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="leading-none">
            <span className="block text-3xl md:text-4xl font-black tracking-tight" style={serif}>Old Stone</span>
            <span className="block text-[10px] tracking-[0.45em] uppercase mt-1 text-[#b3261e] font-bold">Deli &amp; Market · Since 1994</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider">
            <span>Menu</span><span>Catering</span><span>Market</span><span>Visit</span>
            <span className="bg-[#2b1d14] text-[#f6efe2] px-5 py-2.5 rounded-full normal-case tracking-normal">Order for pickup</span>
          </div>
          <Menu className="md:hidden w-7 h-7" />
        </div>
      </div>

      {/* Hero */}
      <section className="container mx-auto px-6 py-14 md:py-20 grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-block bg-[#f2c94c] text-[#2b1d14] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm mb-6 -rotate-1">
            Two minutes from the train
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6" style={serif}>
            Real sandwiches.<br /><span className="italic text-[#b3261e]">Sliced to order.</span>
          </motion.h1>
          <p className="text-lg text-[#5a4434] max-w-md mb-8 leading-relaxed">
            Premium cold cuts sliced thin, cutlets fried every morning, and coffee that's ready before your 6:52. Call ahead and it's waiting at the counter.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="bg-[#b3261e] text-white font-bold px-7 py-3.5 rounded-full shadow-[4px_4px_0_#2b1d14]">See today's menu</span>
            <span className="border-2 border-[#2b1d14] font-bold px-7 py-3.5 rounded-full">Catering trays</span>
          </div>
        </div>

        {/* Chalkboard */}
        <motion.div initial={{ opacity: 0, rotate: 2 }} animate={{ opacity: 1, rotate: -1.5 }} transition={{ delay: 0.25 }} className="bg-[#22302a] text-[#f3eee3] rounded-lg p-7 md:p-9 shadow-[10px_10px_0_#2b1d14] border-[10px] border-[#8a5a33]">
          <p className="text-center text-sm tracking-[0.35em] uppercase text-[#f2c94c] mb-1">Today's board</p>
          <p className="text-center text-3xl font-bold italic mb-6" style={serif}>Specials</p>
          {[
            ["Meatball parm hero", "11.95"],
            ["Chicken noodle soup", "6.50"],
            ["Egg sandwich + coffee", "8.00"],
            ["Apple cider donuts (½ dz)", "7.00"],
          ].map(([n, p]) => (
            <div key={n} className="flex items-baseline gap-2 py-2 text-lg" style={{ fontFamily: "'Caveat', cursive" }}>
              <span className="text-xl">{n}</span>
              <span className="flex-1 border-b border-dashed border-[#f3eee3]/30" />
              <span className="text-[#f2c94c] text-xl">{p}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Quick info */}
      <section className="bg-[#2b1d14] text-[#f6efe2]">
        <div className="container mx-auto px-6 py-8 grid sm:grid-cols-3 gap-6">
          {[
            { icon: Coffee, t: "Coffee by 6am", s: "Weekdays, every day" },
            { icon: Truck, t: "Office catering", s: "Trays for 10 to 100" },
            { icon: MapPin, t: "Easy parking", s: "Right out front" },
          ].map((i) => (
            <div key={i.t} className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#f2c94c] text-[#2b1d14] flex items-center justify-center"><i.icon className="w-5 h-5" /></div>
              <div><p className="font-bold">{i.t}</p><p className="text-sm text-[#f6efe2]/60">{i.s}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[#b3261e] font-bold uppercase tracking-widest text-xs mb-2 flex items-center gap-2"><Sandwich className="w-4 h-4" /> From the counter</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight" style={serif}>House favorites</h2>
          </div>
          <span className="text-sm text-[#5a4434]">Every sandwich comes with a pickle. Obviously.</span>
        </div>
        <div className="grid md:grid-cols-2 gap-x-12">
          {specials.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="py-5 border-b-2 border-dotted border-[#2b1d14]/25">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-bold" style={serif}>
                  {s.name} {s.hot && <span className="ml-1 text-[10px] align-middle bg-[#b3261e] text-white px-1.5 py-0.5 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Hot</span>}
                </h3>
                <span className="font-bold text-[#b3261e] text-lg">${s.price}</span>
              </div>
              <p className="text-sm text-[#5a4434] mt-1">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Catering */}
      <section className="container mx-auto px-6 pb-20">
        <div className="bg-[#f2c94c] rounded-2xl p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center border-2 border-[#2b1d14] shadow-[8px_8px_0_#2b1d14]">
          <div>
            <ChefHat className="w-8 h-8 mb-3" />
            <h2 className="text-3xl md:text-4xl font-black mb-3" style={serif}>Feeding the whole office?</h2>
            <p className="text-[#2b1d14]/80 max-w-lg">Sandwich platters, salads, cookie trays and hot chafing dishes. Order by 3pm and we'll have it ready the next morning.</p>
          </div>
          <span className="bg-[#2b1d14] text-[#f6efe2] font-bold px-8 py-4 rounded-full text-center whitespace-nowrap">Get a catering quote</span>
        </div>
      </section>

      {/* Hours + review */}
      <section className="border-t-2 border-[#2b1d14]">
        <div className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-black mb-5" style={serif}>Hours</h3>
            {[["Mon to Fri", "6:00am to 3:00pm"], ["Saturday", "7:00am to 2:00pm"], ["Sunday", "7:00am to 1:00pm"]].map(([d, h]) => (
              <div key={d} className="flex justify-between py-2.5 border-b border-[#2b1d14]/15"><span>{d}</span><span className="font-semibold">{h}</span></div>
            ))}
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-2xl md:text-3xl italic leading-snug mb-4" style={serif}>"I grab a Station Master before the train three days a week. They know my order before I say it."</p>
            <p className="text-sm text-[#5a4434]">Sample review · placeholder text</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OldStoneDeliSite;
