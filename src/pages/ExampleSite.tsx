import { useEffect } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSampleSite } from "@/data/sampleSites";

const ExampleSite = () => {
  const { slug } = useParams<{ slug: string }>();
  const [params] = useSearchParams();
  const isPreview = params.get("preview") === "1";
  const site = getSampleSite(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!site) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Site Not Found</h1>
          <Link to="/portfolio">
            <Button variant="hero">Back to sample sites</Button>
          </Link>
        </div>
      </div>
    );
  }

  const SiteComponent = site.component;

  // Bare render used for the thumbnails on the portfolio and home pages
  if (isPreview) {
    return (
      <div className="bg-white">
        <SiteComponent />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky back bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/50"
      >
        <div className="container mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between gap-3">
          <Link to="/portfolio">
            <Button variant="ghost" size="sm" className="gap-2 px-2">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">All sample sites</span>
              <span className="sm:hidden">Back</span>
            </Button>
          </Link>
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: site.accent }} />
            <span className="text-xs sm:text-sm text-muted-foreground font-medium truncate">Sample design · {site.name}</span>
          </div>
          <Link to="/#contact" className="hidden md:block">
            <Button variant="hero" size="sm">Get one like this</Button>
          </Link>
        </div>
      </motion.div>

      {/* The sample site */}
      <div className="pt-14">
        <SiteComponent />
      </div>

      {/* Bottom CTA */}
      <div className="bg-background border-t border-border/30 py-16 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">Built by wyattsweb</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Want a site like this for your business?</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8 font-light">
          Tell me about your business and I'll put together a free homepage preview, before you pay anything.
        </p>
        <Link to="/#contact">
          <Button variant="hero" size="lg" className="gap-2">
            Get my free preview <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        <p className="text-xs text-muted-foreground/60 mt-8">
          This is a sample design for a made-up business, not a real company's website.
        </p>
      </div>
    </div>
  );
};

export default ExampleSite;
