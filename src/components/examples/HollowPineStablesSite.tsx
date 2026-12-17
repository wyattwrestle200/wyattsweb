import { motion } from "framer-motion";
import { Menu, ArrowRight, Sun, Home, Trophy, Users } from "lucide-react";

const serif = { fontFamily: "'Cormorant Garamond', Georgia, serif" };

const programs = [
  { icon: Users, title: "Riding Lessons", desc: "Private and small-group lessons for ages 6 to adult, from first ride to jumping courses.", detail: "Weekdays after school · Saturdays" },
  { icon: Home, title: "Full Board", desc: "Twelve-by-twelve stalls, daily turnout on 40 acres, and a barn manager who lives on site.", detail: "Limited stalls available" },
  { icon: Sun, title: "Summer Camp", desc: "Week-long day camps with riding, grooming, barn chores and a horse show on Friday.", detail: "June to August · ages 7 to 14" },
  { icon: Trophy, title: "Show Team", desc: "Coaching and trailering for local hunter/jumper shows across the Hudson Valley.", detail: "By invitation after evaluation" },
];

const Landscape = ({ tone }: { tone: "dawn" | "dusk" | "field" }) => {
  const palette = {
    dawn: ["#f3d9b1", "#c9a27a", "#7c8a5c", "#4f5d3b"],
    dusk: ["#d9b8a0", "#9c7a6a", "#5f6b55", "#36412f"],
    field: ["#e8e2c8", "#b9b48a", "#88925f", "#5a6640"],
  }[tone];
  return (
    <svg viewBox="0 0 400 260" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="260" fill={palette[0]} />
      <circle cx="300" cy="80" r="34" fill="#fff6e6" opacity="0.7" />
      <path d="M0 150 C 80 110 160 140 240 115 S 360 100 400 120 L400 260 L0 260Z" fill={palette[1]} />
      <path d="M0 185 C 100 160 200 190 300 165 S 380 160 400 170 L400 260 L0 260Z" fill={palette[2]} />
      {/* fence */}
      {Array.from({ length: 11 }).map((_, i) => (
        <rect key={i} x={i * 40 + 6} y="190" width="4" height="34" fill="#efe6d4" />
      ))}
      <rect x="0" y="198" width="400" height="3" fill="#efe6d4" />
      <rect x="0" y="212" width="400" height="3" fill="#efe6d4" />
      {/* pines */}
      {[[40, 168, 26], [62, 172, 20], [330, 160, 24], [352, 166, 18], [372, 162, 22]].map(([x, y, h], i) => (
        <path key={i} d={`M${x} ${y} L${x + h * 0.35} ${y - h} L${x + h * 0.7} ${y} Z`} fill={palette[3]} />
      ))}
      {/* barn */}
      <g transform="translate(232 128)">
        <path d="M0 22 L10 6 L30 0 L50 6 L60 22 L60 58 L0 58 Z" fill="#8c3b2e" />
        <path d="M0 22 L10 6 L30 0 L50 6 L60 22" fill="none" stroke="#efe6d4" strokeWidth="2" />
        <rect x="22" y="34" width="16" height="24" fill="#5e241b" />
        <path d="M22 34 L38 58 M38 34 L22 58" stroke="#efe6d4" strokeWidth="1.5" />
        <rect x="25" y="14" width="10" height="9" fill="#efe6d4" />
        <rect x="60" y="34" width="26" height="24" fill="#7a3327" />
        <path d="M58 34 L88 34" stroke="#efe6d4" strokeWidth="2" />
      </g>
      <path d="M0 230 L400 225 L400 260 L0 260Z" fill={palette[3]} />
    </svg>
  );
};

const HollowPineStablesSite = () => {
  return (
    <div className="bg-[#f7f2e8] text-[#1f2a36]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
      {/* Nav */}
      <div className="bg-[#1f2a36] text-[#f7f2e8]">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-center leading-none">
            <span className="block text-3xl tracking-wide" style={serif}>Hollow Pine</span>
            <span className="block text-[10px] tracking-[0.5em] uppercase text-[#c8a96a] mt-1">Stables · Est. 1978</span>
          </div>
          <div className="hidden md:flex items-center gap-9 text-sm tracking-wide text-[#f7f2e8]/75">
            <span>Lessons</span><span>Boarding</span><span>Camp</span><span>The Farm</span>
            <span className="border border-[#c8a96a] text-[#c8a96a] px-5 py-2 tracking-widest uppercase text-xs">Schedule a visit</span>
          </div>
          <Menu className="md:hidden w-7 h-7" />
        </div>
      </div>

      {/* Hero */}
      <section className="relative h-[78vh] min-h-[520px] overflow-hidden">
        <div className="absolute inset-0"><Landscape tone="dawn" /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1f2a36]/85 via-[#1f2a36]/40 to-transparent" />
        <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#c8a96a] uppercase tracking-[0.4em] text-xs mb-5">A family farm in the hills of northern Westchester</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.8 }} className="text-6xl md:text-8xl text-[#f7f2e8] leading-[0.95] max-w-3xl mb-6" style={serif}>
            Where riders <em className="text-[#e7cf9a]">grow up</em> with horses.
          </motion.h1>
          <p className="text-[#f7f2e8]/80 text-lg max-w-lg mb-9">Lessons, boarding and summer camp on 40 acres of pasture and trails, twenty minutes from the train.</p>
          <div className="flex flex-wrap gap-4">
            <span className="bg-[#c8a96a] text-[#1f2a36] px-8 py-4 uppercase tracking-widest text-xs font-semibold flex items-center gap-2">Book a trial lesson <ArrowRight className="w-4 h-4" /></span>
            <span className="border border-[#f7f2e8]/50 text-[#f7f2e8] px-8 py-4 uppercase tracking-widest text-xs font-semibold">Tour the barn</span>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="container mx-auto px-6 py-24 grid md:grid-cols-[1fr_1.3fr] gap-14 items-center">
        <h2 className="text-4xl md:text-5xl leading-tight" style={serif}>Quiet horses, patient instructors, and a barn that feels like home.</h2>
        <p className="text-[#1f2a36]/70 text-lg leading-relaxed">
          We keep our lesson program small on purpose. Every rider learns to groom, tack up and care for their horse, not only to ride it. Parents are always welcome to watch from the viewing porch, coffee included.
        </p>
      </section>

      {/* Programs */}
      <section className="bg-[#1f2a36] text-[#f7f2e8] py-24">
        <div className="container mx-auto px-6">
          <p className="text-[#c8a96a] uppercase tracking-[0.4em] text-xs mb-3 text-center">Programs</p>
          <h2 className="text-5xl text-center mb-16" style={serif}>Something for every rider</h2>
          <div className="grid md:grid-cols-2 gap-px bg-[#f7f2e8]/10">
            {programs.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-[#1f2a36] p-10 group">
                <p.icon className="w-7 h-7 text-[#c8a96a] mb-6" />
                <h3 className="text-3xl mb-3" style={serif}>{p.title}</h3>
                <p className="text-[#f7f2e8]/65 leading-relaxed mb-5">{p.desc}</p>
                <p className="text-xs uppercase tracking-[0.25em] text-[#c8a96a]">{p.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[420px]">
          <div className="col-span-2 row-span-2 overflow-hidden"><Landscape tone="field" /></div>
          <div className="overflow-hidden"><Landscape tone="dusk" /></div>
          <div className="overflow-hidden bg-[#c8a96a] flex items-center justify-center p-6 text-center"><p className="text-2xl text-[#1f2a36]" style={serif}>40 acres of pasture and trails</p></div>
          <div className="overflow-hidden bg-[#1f2a36] flex items-center justify-center p-6 text-center"><p className="text-2xl text-[#f7f2e8]" style={serif}>Indoor arena for winter riding</p></div>
          <div className="overflow-hidden"><Landscape tone="dawn" /></div>
        </div>
      </section>

      {/* Testimonial + CTA */}
      <section className="border-t border-[#1f2a36]/15">
        <div className="container mx-auto px-6 py-20 text-center max-w-3xl">
          <p className="text-3xl md:text-4xl leading-snug mb-5" style={serif}>"My daughter started here at seven, scared of the ponies. Now she's the one helping the new kids tack up."</p>
          <p className="text-sm text-[#1f2a36]/50 mb-12">Sample review · placeholder text</p>
          <span className="inline-flex items-center gap-2 bg-[#1f2a36] text-[#f7f2e8] px-10 py-4 uppercase tracking-widest text-xs font-semibold">Schedule a visit <ArrowRight className="w-4 h-4" /></span>
          <p className="text-xs text-[#1f2a36]/40 mt-10">Sample concept design · farm name and details are placeholders</p>
        </div>
      </section>
    </div>
  );
};

export default HollowPineStablesSite;
