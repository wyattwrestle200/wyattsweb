import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SitePreview from "@/components/SitePreview";
import { sampleSites } from "@/data/sampleSites";

const featured = sampleSites.filter((s) => s.featured);

const SampleWorkSection = () => {
  return (
    <section id="work" className="py-28 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">Sample sites</span>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight">
              Built for <span className="gradient-text">local businesses</span>
            </h2>
            <p className="text-muted-foreground mt-4 font-light">
              Delis, tree services, groomers, horse farms. Each sample has its own style and is built to get customers to call or book.
            </p>
          </div>
          <Link to="/portfolio">
            <Button variant="outline" className="gap-2">
              See all samples <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {featured.map((site, i) => (
            <motion.div
              key={site.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link to={`/example/${site.slug}`} className="group block">
                <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.25 }}>
                  <SitePreview slug={site.slug} domain={site.domain} />
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold group-hover:text-primary transition-colors">{site.name}</h3>
                      <p className="text-sm text-muted-foreground font-light">{site.category}</p>
                    </div>
                    <span className="text-sm text-primary flex items-center gap-1 whitespace-nowrap pt-1">
                      View site <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground/60 mt-10">Sample designs for made-up businesses, not real client websites.</p>
      </div>
    </section>
  );
};

export default SampleWorkSection;
