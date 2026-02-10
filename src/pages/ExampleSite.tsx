import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import SummitRoofingSite from "@/components/examples/SummitRoofingSite";
import BellasItalianSite from "@/components/examples/BellasItalianSite";
import CrossFitSite from "@/components/examples/CrossFitSite";
import SerenitySite from "@/components/examples/SerenitySite";
import HudsonAutoSite from "@/components/examples/HudsonAutoSite";
import CornerBakerySite from "@/components/examples/CornerBakerySite";

const siteComponents: Record<string, { component: React.FC; name: string; accentHue: number }> = {
  "summit-roofing": { component: SummitRoofingSite, name: "Summit Roofing Co.", accentHue: 30 },
  "bellas-italian": { component: BellasItalianSite, name: "Bella's Italian Kitchen", accentHue: 0 },
  "crossfit-hudson": { component: CrossFitSite, name: "CrossFit Hudson Valley", accentHue: 150 },
  "serenity-spa": { component: SerenitySite, name: "Serenity Spa & Wellness", accentHue: 270 },
  "hudson-auto": { component: HudsonAutoSite, name: "Hudson Auto Repair", accentHue: 199 },
  "corner-bakery": { component: CornerBakerySite, name: "The Corner Bakery", accentHue: 330 },
};

const ExampleSite = () => {
  const { slug } = useParams<{ slug: string }>();
  const site = slug ? siteComponents[slug] : null;

  if (!site) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Site Not Found</h1>
          <Link to="/portfolio">
            <Button variant="hero">Back to Portfolio</Button>
          </Link>
        </div>
      </div>
    );
  }

  const SiteComponent = site.component;

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky back bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/50"
      >
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/portfolio">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: `hsl(${site.accentHue}, 70%, 55%)` }} />
            <span className="text-sm text-muted-foreground font-medium">Concept Preview — {site.name}</span>
          </div>
        </div>
      </motion.div>

      {/* The unique site */}
      <div className="pt-14">
        <SiteComponent />
      </div>

      {/* Bottom disclaimer */}
      <div className="bg-card/30 border-t border-border/30 py-8 text-center">
        <p className="text-xs text-muted-foreground mb-4">This is a concept design by <span className="text-primary font-medium">wyattsweb</span> — not a real business website.</p>
        <Link to="/#contact">
          <Button variant="hero" size="lg">Want Something Like This?</Button>
        </Link>
      </div>
    </div>
  );
};

export default ExampleSite;
