import { motion } from "framer-motion";
import { Menu, CalendarHeart, Sparkles, Bath, Scissors, Heart, PawPrint, Clock } from "lucide-react";

const round = { fontFamily: "'Fredoka', 'Inter Tight', sans-serif" };

const packages = [
  { name: "Bath & Brush", small: "45", medium: "55", large: "70", color: "#ffe1d6", items: ["Warm bath + blow dry", "Brush out", "Nails + ears"] },
  { name: "Full Groom", small: "70", medium: "85", large: "105", color: "#d9f2e6", items: ["Everything in Bath & Brush", "Breed or custom haircut", "Bandana or bow"], popular: true },
  { name: "Spa Day", small: "90", medium: "110", large: "135", color: "#e6e0ff", items: ["Full groom", "Blueberry facial", "Paw balm + teeth brushing"] },
];

const Paw = ({ className = "", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden>
    <ellipse cx="32" cy="42" rx="14" ry="12" fill="currentColor" />
    <circle cx="16" cy="26" r="6" fill="currentColor" />
    <circle cx="26" cy="16" r="6" fill="currentColor" />
    <circle cx="38" cy="16" r="6" fill="currentColor" />
    <circle cx="48" cy="26" r="6" fill="currentColor" />
  </svg>
);

const BramblePetSpaSite = () => {
  return (
    <div className="bg-[#fffaf5] text-[#3b2f4a] overflow-hidden" style={{ fontFamily: "'Nunito', 'Inter Tight', sans-serif" }}>
      {/* Nav */}
      <div className="container mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-full bg-[#ff8a65] text-white flex items-center justify-center"><PawPrint className="w-6 h-6" /></div>
          <span className="text-2xl font-semibold" style={round}>Bramble <span className="text-[#ff8a65]">Pet Spa</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-semibold text-[#3b2f4a]/75">
          <span>Services</span><span>Prices</span><span>First visit</span><span>Gallery</span>
          <span className="bg-[#3b2f4a] text-white px-5 py-2.5 rounded-full">Book a groom</span>
        </div>
        <Menu className="md:hidden w-7 h-7" />
      </div>

      {/* Hero */}
      <section className="container mx-auto px-6 pt-8 pb-20 grid md:grid-cols-2 gap-10 items-center relative">
        <Paw className="absolute -left-10 bottom-2 w-24 text-[#ffd8c8] rotate-[-20deg]" />
        <Paw className="absolute right-10 -top-2 w-14 text-[#d9f2e6] rotate-[25deg]" />
        <div className="relative z-10">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 bg-[#d9f2e6] text-[#1f7a52] font-bold text-sm px-4 py-1.5 rounded-full mb-6">
            <Sparkles className="w-4 h-4" /> Cage-free, one pup at a time
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-semibold leading-[1.02] mb-6" style={round}>
            Fluffy, happy &amp; <span className="text-[#ff8a65]">home by lunch.</span>
          </motion.h1>
          <p className="text-lg text-[#3b2f4a]/70 max-w-md mb-8">
            Gentle grooming for dogs and cats in a calm, quiet salon. No crates, no long waits, and a text the minute your pet is ready.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="bg-[#ff8a65] text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-[#ff8a65]/30 flex items-center gap-2"><CalendarHeart className="w-5 h-5" /> Book online</span>
            <span className="bg-white border-2 border-[#3b2f4a]/10 font-bold px-7 py-3.5 rounded-full">See prices</span>
          </div>
        </div>

        {/* Illustrated pup card */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative z-10 mx-auto w-full max-w-sm">
          <div className="aspect-square rounded-[42%_58%_55%_45%/48%_42%_58%_52%] bg-gradient-to-br from-[#ffd8c8] via-[#ffe9dc] to-[#e6e0ff] flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="w-3/4" aria-hidden>
              <ellipse cx="100" cy="150" rx="62" ry="34" fill="#f5c9a0" />
              <ellipse cx="58" cy="78" rx="22" ry="38" fill="#c98b5b" transform="rotate(-18 58 78)" />
              <ellipse cx="142" cy="78" rx="22" ry="38" fill="#c98b5b" transform="rotate(18 142 78)" />
              <circle cx="100" cy="95" r="52" fill="#f5c9a0" />
              <circle cx="82" cy="88" r="6" fill="#3b2f4a" />
              <circle cx="118" cy="88" r="6" fill="#3b2f4a" />
              <circle cx="84" cy="86" r="2" fill="#fff" />
              <circle cx="120" cy="86" r="2" fill="#fff" />
              <ellipse cx="100" cy="106" rx="10" ry="7" fill="#3b2f4a" />
              <path d="M90 116 Q100 126 110 116" stroke="#3b2f4a" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M70 140 L100 152 L130 140 L118 160 L82 160 Z" fill="#ff8a65" />
              <circle cx="60" cy="40" r="7" fill="#fff" opacity="0.8" />
              <circle cx="150" cy="32" r="5" fill="#fff" opacity="0.8" />
              <circle cx="165" cy="60" r="9" fill="#fff" opacity="0.6" />
            </svg>
          </div>
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#ff8a65]" />
            <div className="text-sm"><p className="font-bold">Next opening</p><p className="text-[#3b2f4a]/60">Thursday, 10:30am</p></div>
          </div>
          <div className="absolute -top-3 -right-2 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 text-sm font-bold">
            <Heart className="w-4 h-4 text-[#ff8a65] fill-[#ff8a65]" /> "Pickup in 15!"
          </div>
        </motion.div>
      </section>

      {/* What's included */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 grid sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: Bath, t: "Hypoallergenic shampoo", s: "Oatmeal and unscented options for sensitive skin" },
            { icon: Scissors, t: "Hand-scissored cuts", s: "Breed standard or the shaggy look you love" },
            { icon: Heart, t: "Senior & anxious pups", s: "Extra breaks and a slower pace, at no extra charge" },
          ].map((f) => (
            <div key={f.t} className="px-4">
              <div className="w-14 h-14 rounded-2xl bg-[#fff1ea] text-[#ff8a65] flex items-center justify-center mx-auto mb-4"><f.icon className="w-7 h-7" /></div>
              <h3 className="text-xl font-semibold mb-1" style={round}>{f.t}</h3>
              <p className="text-sm text-[#3b2f4a]/60">{f.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Prices */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-3" style={round}>Simple, honest prices</h2>
        <p className="text-center text-[#3b2f4a]/60 mb-12">Small (under 25 lb) · Medium (25 to 60 lb) · Large (60 lb +)</p>
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-3xl p-7 relative" style={{ backgroundColor: p.color }}>
              {p.popular && <span className="absolute -top-3 left-7 bg-[#3b2f4a] text-white text-xs font-bold px-3 py-1 rounded-full">Most booked</span>}
              <h3 className="text-2xl font-semibold mb-4" style={round}>{p.name}</h3>
              <div className="flex gap-2 mb-5">
                {[["S", p.small], ["M", p.medium], ["L", p.large]].map(([s, v]) => (
                  <div key={s} className="flex-1 bg-white/70 rounded-xl py-2 text-center">
                    <p className="text-xs font-bold text-[#3b2f4a]/50">{s}</p>
                    <p className="text-xl font-bold" style={round}>${v}</p>
                  </div>
                ))}
              </div>
              <ul className="space-y-2">
                {p.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm"><PawPrint className="w-3.5 h-3.5 text-[#ff8a65]" /> {it}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="container mx-auto px-6 pb-20">
        <div className="bg-[#3b2f4a] text-white rounded-[2rem] p-10 md:p-14 text-center relative overflow-hidden">
          <Paw className="absolute -right-6 -bottom-6 w-40 text-white/5" />
          <h2 className="text-3xl md:text-5xl font-semibold mb-4" style={round}>First visit? It's 20% off.</h2>
          <p className="text-white/70 max-w-lg mx-auto mb-8">Pick a time online in under a minute. We'll text you a reminder the day before and a photo when your pet is done.</p>
          <span className="inline-block bg-[#ff8a65] text-white font-bold px-9 py-4 rounded-full">Book your first groom</span>
          <p className="text-xs text-white/40 mt-8">Sample concept design · name, prices and details are placeholders</p>
        </div>
      </section>
    </div>
  );
};

export default BramblePetSpaSite;
