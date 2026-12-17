import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Info, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SitePreview from "@/components/SitePreview";
import { sampleSites } from "@/data/sampleSites";

const featured = sampleSites.filter((s) => s.featured);
const more = sampleSites.filter((s) => !s.featured);

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <Link to="/">
            <Button variant="ghost" className="mb-8 group gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-8 max-w-3xl">
            <span className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">Sample sites</span>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
              What your site <span className="gradient-text">could look like</span>
            </h1>
            <p className="text-muted-foreground text-lg font-light">
              Full sample websites for the kinds of local businesses I work with. Each one has its own look, works on phones, and is built around one goal: getting customers to call, book or stop by. Tap any of them to scroll through the whole site.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex items-center gap-3 mb-16 px-5 py-3.5 rounded-xl bg-card/50 border border-border/50 w-fit">
            <Info className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-sm text-muted-foreground font-light">
              These are sample designs for made-up businesses, not real client websites.
            </span>
          </motion.div>

          {/* Featured samples */}
          <div className="space-y-24 md:space-y-32">
            {featured.map((site, i) => (
              <motion.div
                key={site.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className={`grid lg:grid-cols-[1.45fr_1fr] gap-10 lg:gap-14 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <Link to={`/example/${site.slug}`} className="block group">
                  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="relative">
                    <div className="absolute -inset-6 rounded-3xl blur-3xl opacity-20 group-hover:opacity-30 transition-opacity" style={{ backgroundColor: site.accent }} />
                    <div className="relative">
                      <SitePreview slug={site.slug} domain={site.domain} />
                    </div>
                  </motion.div>
                </Link>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: site.accent }}>{site.category}</span>
                  <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3 mb-4">{site.name}</h2>
                  <p className="text-muted-foreground font-light leading-relaxed mb-6">{site.description}</p>
                  <ul className="space-y-2.5 mb-8">
                    {site.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3 text-sm">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: `${site.accent}26` }}>
                          <Check className="w-3 h-3" style={{ color: site.accent }} />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/example/${site.slug}`}>
                    <Button variant="hero" className="gap-2">
                      View the full site <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* More concepts */}
          <div className="mt-32">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-2">More sample designs</h2>
            <p className="text-muted-foreground font-light mb-10">Restaurants, contractors, gyms and more.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {more.map((site) => (
                <Link key={site.slug} to={`/example/${site.slug}`} className="group block">
                  <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
                    <SitePreview slug={site.slug} domain={site.domain} aspect={0.7} />
                    <div className="mt-4 flex items-center justify-between">
                      <h3 className="font-display font-semibold group-hover:text-primary transition-colors">{site.name}</h3>
                      <span className="text-xs text-muted-foreground">{site.category}</span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-32 rounded-3xl border border-border/50 bg-card/40 p-10 md:p-14 text-center">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-4">See your business here next</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 font-light">
              Tell me what you do and I'll build a free homepage preview for your business. You only pay if you love it.
            </p>
            <Link to="/#contact">
              <Button variant="hero" size="xl" className="gap-2">
                Get my free preview <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
