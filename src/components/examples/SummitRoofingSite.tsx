import { motion } from "framer-motion";
import { Shield, Phone, Star, CheckCircle, HardHat, CloudRain, Home, Wrench } from "lucide-react";

const SummitRoofingSite = () => {
  return (
    <div className="font-sans">
      {/* Navbar */}
      <div className="bg-[hsl(30,40%,12%)] border-b border-[hsl(30,30%,20%)]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[hsl(30,70%,50%)] flex items-center justify-center">
              <HardHat className="w-4 h-4 text-[hsl(30,40%,10%)]" />
            </div>
            <span className="font-bold text-lg tracking-tight text-[hsl(30,10%,90%)]">Summit Roofing</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Services", "Gallery", "Reviews", "Areas"].map((item) => (
              <span key={item} className="text-sm text-[hsl(30,10%,60%)] cursor-default">{item}</span>
            ))}
            <span className="bg-[hsl(30,70%,50%)] text-[hsl(30,40%,8%)] text-sm font-bold px-5 py-2 rounded-lg cursor-default flex items-center gap-2">
              <Phone className="w-3 h-3" /> Free Estimate
            </span>
          </div>
        </div>
      </div>

      {/* Hero — bold, trust-focused */}
      <section className="relative py-28 md:py-40 bg-[hsl(30,40%,8%)] overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHBhdGggZD0iTTAgMzBMMzAgMEw2MCAzMEwzMCA2MFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCBmaWxsPSJ1cmwoI2EpIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIi8+PC9zdmc+')] opacity-50" />
        <div className="absolute top-10 right-10 w-[300px] h-[300px] rounded-full bg-[hsl(30,70%,50%/0.08)] blur-[100px]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex items-center gap-2 mb-6">
              <Shield className="w-5 h-5 text-[hsl(30,70%,50%)]" />
              <span className="text-sm font-semibold text-[hsl(30,70%,55%)] uppercase tracking-wider">Licensed & Insured</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }} className="text-5xl md:text-7xl font-extrabold text-[hsl(30,10%,92%)] leading-[1.05] mb-6">
              Protect What<br />
              <span className="text-[hsl(30,70%,50%)]">Matters Most</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-[hsl(30,10%,60%)] text-lg max-w-xl mb-8 leading-relaxed">
              Expert roofing for the Hudson Valley. From storm repairs to full replacements — done right, on time, every time.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-wrap gap-4">
              <span className="bg-[hsl(30,70%,50%)] text-[hsl(30,40%,8%)] font-bold px-8 py-3 rounded-lg cursor-default text-base">Get Free Estimate</span>
              <span className="border-2 border-[hsl(30,30%,25%)] text-[hsl(30,10%,70%)] font-semibold px-8 py-3 rounded-lg cursor-default text-base">View Our Work</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="bg-[hsl(30,70%,50%)] py-4">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { val: "500+", label: "Roofs Completed" },
            { val: "20+", label: "Years Experience" },
            { val: "5★", label: "Google Rating" },
            { val: "100%", label: "Satisfaction" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-extrabold text-xl text-[hsl(30,40%,8%)]">{s.val}</div>
              <div className="text-xs text-[hsl(30,40%,15%)] font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Services — card grid */}
      <section className="py-24 bg-[hsl(30,20%,6%)]">
        <div className="container mx-auto px-6">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-[hsl(30,10%,90%)] mb-12 text-center">
            Our <span className="text-[hsl(30,70%,50%)]">Services</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Home, title: "Roof Replacement", desc: "Complete tear-off and installation with premium materials" },
              { icon: CloudRain, title: "Storm Damage", desc: "Emergency repairs and insurance claim assistance" },
              { icon: Wrench, title: "Gutter Systems", desc: "Seamless gutter installation and leaf guards" },
              { icon: CheckCircle, title: "Free Inspections", desc: "Comprehensive roof assessment with photo report" },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[hsl(30,20%,10%)] border border-[hsl(30,20%,16%)] rounded-xl p-6 hover:border-[hsl(30,70%,50%/0.3)] transition-colors cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-[hsl(30,70%,50%/0.15)] flex items-center justify-center mb-4">
                  <s.icon className="w-5 h-5 text-[hsl(30,70%,50%)]" />
                </div>
                <h3 className="font-bold text-[hsl(30,10%,88%)] mb-2">{s.title}</h3>
                <p className="text-sm text-[hsl(30,10%,55%)] leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[hsl(30,40%,8%)] border-t border-[hsl(30,20%,14%)]">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <div className="flex justify-center gap-1 mb-6">
            {[1,2,3,4,5].map((s) => <Star key={s} className="w-5 h-5 text-[hsl(30,70%,50%)] fill-[hsl(30,70%,50%)]" />)}
          </div>
          <p className="text-xl text-[hsl(30,10%,75%)] italic leading-relaxed mb-4">
            "Summit replaced our entire roof in just two days. Professional crew, fair pricing, and the result looks amazing."
          </p>
          <span className="text-sm text-[hsl(30,70%,55%)] font-medium">— Sarah M., Beacon NY</span>
        </div>
      </section>
    </div>
  );
};

export default SummitRoofingSite;
