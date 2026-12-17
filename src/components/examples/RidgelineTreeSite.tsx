import { motion } from "framer-motion";
import { Phone, Menu, TreePine, Scissors, Leaf, Snowflake, ShieldCheck, Zap, Check } from "lucide-react";

const display = { fontFamily: "'Barlow Condensed', 'Inter Tight', sans-serif" };

const services = [
  { icon: TreePine, title: "Tree Removal", desc: "Safe takedowns of dead, leaning or storm-damaged trees, close to houses and power lines." },
  { icon: Scissors, title: "Pruning & Trimming", desc: "Crown thinning, deadwood removal and clearance cuts that keep trees healthy." },
  { icon: Leaf, title: "Lawn & Garden", desc: "Weekly mowing, spring and fall cleanups, mulch, edging and new plantings." },
  { icon: Snowflake, title: "Snow Plowing", desc: "Driveway plowing and salting on a seasonal contract, before you leave for work." },
];

const Ridgeline = () => {
  return (
    <div className="bg-[#0f1f17] text-[#eef3ea]" style={{ fontFamily: "'Barlow', 'Inter Tight', sans-serif" }}>
      {/* Nav */}
      <div>
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#a3e635] text-[#0f1f17] rounded-md flex items-center justify-center"><TreePine className="w-6 h-6" /></div>
            <div className="leading-none" style={display}>
              <span className="block text-2xl font-extrabold uppercase tracking-wide">Ridgeline</span>
              <span className="block text-xs uppercase tracking-[0.3em] text-[#a3e635]">Tree &amp; Landscape</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider text-[#eef3ea]/80">
            <span>Services</span><span>Our Work</span><span>Service Area</span><span>About</span>
            <span className="flex items-center gap-2 bg-[#a3e635] text-[#0f1f17] px-5 py-2.5 rounded-md"><Phone className="w-4 h-4" /> (845) 555-0187</span>
          </div>
          <Menu className="md:hidden w-7 h-7" />
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Layered hills + treeline */}
        <svg className="absolute bottom-0 left-0 w-full h-[55%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden>
          <path d="M0 220 C 240 120 420 200 640 140 S 1080 60 1440 160 L1440 400 L0 400 Z" fill="#163024" />
          <path d="M0 290 C 300 220 520 300 760 240 S 1200 200 1440 260 L1440 400 L0 400 Z" fill="#1d3d2d" />
          {Array.from({ length: 34 }).map((_, i) => {
            const x = i * 44 + (i % 3) * 7;
            const h = 60 + ((i * 37) % 50);
            const base = 300 - ((i * 13) % 30);
            return <path key={i} d={`M${x} ${base} L${x + 16} ${base - h} L${x + 32} ${base} Z`} fill="#122a1f" />;
          })}
          <path d="M0 340 L1440 330 L1440 400 L0 400 Z" fill="#0f1f17" />
        </svg>
        <div className="container mx-auto px-6 pt-16 pb-44 md:pt-24 md:pb-56 relative z-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 border border-[#a3e635]/40 text-[#a3e635] text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
            <Zap className="w-3.5 h-3.5" /> 24/7 storm cleanup
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="text-6xl md:text-8xl font-extrabold uppercase leading-[0.88] tracking-tight mb-6 max-w-4xl" style={display}>
            Big trees.<br />Small footprint.<br /><span className="text-[#a3e635]">Clean yards.</span>
          </motion.h1>
          <p className="text-lg md:text-xl text-[#eef3ea]/75 max-w-xl mb-8">
            Tree work and landscaping for homes across northern Westchester and Putnam. Fully insured crews, and we leave your lawn cleaner than we found it.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="bg-[#a3e635] text-[#0f1f17] font-bold uppercase tracking-wide px-8 py-4 rounded-md" style={display}>Get a free estimate</span>
            <span className="border border-[#eef3ea]/30 font-bold uppercase tracking-wide px-8 py-4 rounded-md" style={display}>See our work</span>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-[#a3e635] text-[#0f1f17]">
        <div className="container mx-auto px-6 py-5 flex flex-wrap justify-center md:justify-between gap-x-10 gap-y-3 font-bold uppercase tracking-wide text-sm" style={display}>
          {["Fully insured", "Free written estimates", "Crane & bucket truck", "Stump grinding", "Firewood available"].map((t) => (
            <span key={t} className="flex items-center gap-2"><Check className="w-4 h-4" /> {t}</span>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-6 py-20">
        <p className="text-[#a3e635] text-xs font-semibold uppercase tracking-[0.3em] mb-3">What we do</p>
        <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-12" style={display}>One crew for the whole yard</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-[#163024] border border-[#eef3ea]/10 rounded-xl p-6 hover:border-[#a3e635]/50 transition-colors">
              <s.icon className="w-9 h-9 text-[#a3e635] mb-5" />
              <h3 className="text-2xl font-bold uppercase mb-2" style={display}>{s.title}</h3>
              <p className="text-sm text-[#eef3ea]/65 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process + estimate form */}
      <section className="bg-[#eef3ea] text-[#0f1f17]">
        <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-14 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight mb-8" style={display}>How it works</h2>
            {[
              ["01", "Send a photo", "Snap the tree or yard and tell us what you need."],
              ["02", "Free walk-through", "We come out, look it over and give you a written price."],
              ["03", "Done in a day", "Most jobs wrap the same day, with full cleanup and hauling."],
            ].map(([n, t, d]) => (
              <div key={n} className="flex gap-5 mb-7">
                <span className="text-4xl font-extrabold text-[#4d7c0f]" style={display}>{n}</span>
                <div><h3 className="text-xl font-bold uppercase" style={display}>{t}</h3><p className="text-[#0f1f17]/70">{d}</p></div>
              </div>
            ))}
            <div className="flex items-center gap-3 mt-4 text-sm font-semibold"><ShieldCheck className="w-5 h-5 text-[#4d7c0f]" /> Certificate of insurance sent with every estimate</div>
          </div>
          <div className="bg-white rounded-2xl p-7 shadow-xl border border-[#0f1f17]/10">
            <h3 className="text-2xl font-extrabold uppercase mb-1" style={display}>Free estimate</h3>
            <p className="text-sm text-[#0f1f17]/60 mb-5">We reply within one business day.</p>
            {["Your name", "Phone", "Town"].map((f) => (
              <div key={f} className="mb-3 border border-[#0f1f17]/15 rounded-md px-4 py-3 text-sm text-[#0f1f17]/45">{f}</div>
            ))}
            <div className="mb-4 border border-[#0f1f17]/15 rounded-md px-4 py-3 text-sm text-[#0f1f17]/45 h-24">What can we help with?</div>
            <div className="bg-[#0f1f17] text-[#a3e635] text-center font-bold uppercase tracking-wide py-3.5 rounded-md" style={display}>Request my estimate</div>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="container mx-auto px-6 py-16 text-center">
        <p className="text-[#a3e635] text-xs font-semibold uppercase tracking-[0.3em] mb-3">Service area</p>
        <p className="text-2xl md:text-3xl font-bold uppercase max-w-3xl mx-auto leading-snug" style={display}>
          Northern Westchester · Putnam County · Danbury and Ridgefield, CT
        </p>
        <p className="text-sm text-[#eef3ea]/50 mt-6">Sample concept design · business name, phone and details are placeholders</p>
      </section>
    </div>
  );
};

export default Ridgeline;
