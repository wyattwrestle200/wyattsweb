import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useState } from "react";

const caseStudies = [
  {
    business: "Summit Roofing Co.",
    category: "Roofing Contractor",
    before: "Outdated site with no mobile optimization",
    after: "Modern, fast-loading site with clear CTAs",
    result: "3x more quote requests in first month",
    color: "from-teal to-teal/70",
  },
  {
    business: "Bella's Italian Kitchen",
    category: "Local Restaurant",
    before: "No online presence, relying on word-of-mouth",
    after: "Beautiful site with online reservations",
    result: "40% increase in weekend bookings",
    color: "from-accent to-accent/70",
  },
  {
    business: "CrossFit Westchester",
    category: "Fitness Studio",
    before: "Generic template that didn't convert",
    after: "Custom design with membership signup flow",
    result: "25 new members in first 6 weeks",
    color: "from-primary to-primary/70",
  },
];

const CaseStudyCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-3 block">
            Real Results
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
            Before → After → Result
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            See how strategic web design transforms local businesses
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.business}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`warm-card p-6 cursor-pointer transition-all duration-300 ${
                activeIndex === index ? "ring-2 ring-accent shadow-lg" : ""
              }`}
              onClick={() => setActiveIndex(index)}
            >
              {/* Header */}
              <div className="mb-4">
                <h3 className="font-display text-lg font-semibold text-primary">
                  {study.business}
                </h3>
                <p className="text-sm text-muted-foreground">{study.category}</p>
              </div>

              {/* Before/After/Result */}
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase w-14 shrink-0 pt-0.5">
                    Before
                  </span>
                  <p className="text-sm text-foreground/80">{study.before}</p>
                </div>
                
                <div className="flex items-start gap-2">
                  <span className="text-xs font-semibold text-teal uppercase w-14 shrink-0 pt-0.5">
                    After
                  </span>
                  <p className="text-sm text-foreground/80">{study.after}</p>
                </div>
                
                <div className="flex items-start gap-2 pt-2 border-t border-border">
                  <TrendingUp className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <p className="text-sm font-semibold text-accent">{study.result}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dots indicator for mobile */}
        <div className="flex justify-center gap-2 mt-6 md:hidden">
          {caseStudies.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                activeIndex === index ? "bg-accent w-6" : "bg-primary/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudyCarousel;
