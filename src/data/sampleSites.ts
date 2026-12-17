import SummitRoofingSite from "@/components/examples/SummitRoofingSite";
import BellasItalianSite from "@/components/examples/BellasItalianSite";
import CrossFitSite from "@/components/examples/CrossFitSite";
import SerenitySite from "@/components/examples/SerenitySite";
import HudsonAutoSite from "@/components/examples/HudsonAutoSite";
import CornerBakerySite from "@/components/examples/CornerBakerySite";
import OldStoneDeliSite from "@/components/examples/OldStoneDeliSite";
import RidgelineTreeSite from "@/components/examples/RidgelineTreeSite";
import BramblePetSpaSite from "@/components/examples/BramblePetSpaSite";
import HollowPineStablesSite from "@/components/examples/HollowPineStablesSite";

export interface SampleSite {
  slug: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  accent: string;
  domain: string;
  featured: boolean;
  component: React.FC;
}

export const sampleSites: SampleSite[] = [
  {
    slug: "old-stone-deli",
    name: "Old Stone Deli & Market",
    category: "Deli & Café",
    description: "A neighborhood deli near the train: today's specials board, the full menu, catering trays and a call-ahead button front and center.",
    highlights: ["Call-ahead ordering", "Daily specials board", "Catering quotes"],
    accent: "#b3261e",
    domain: "oldstonedeli.com",
    featured: true,
    component: OldStoneDeliSite,
  },
  {
    slug: "ridgeline-tree",
    name: "Ridgeline Tree & Landscape",
    category: "Tree Service & Landscaping",
    description: "Bold and built to get the phone ringing: services, a free estimate form, how it works, and the towns the crew covers.",
    highlights: ["Free estimate form", "Click-to-call", "Service area"],
    accent: "#a3e635",
    domain: "ridgelinetree.com",
    featured: true,
    component: RidgelineTreeSite,
  },
  {
    slug: "bramble-pet-spa",
    name: "Bramble Pet Spa",
    category: "Pet Grooming",
    description: "Friendly and bright: clear prices by dog size, online booking, and a first-visit offer that turns visitors into appointments.",
    highlights: ["Online booking", "Prices by size", "First-visit offer"],
    accent: "#ff8a65",
    domain: "bramblepetspa.com",
    featured: true,
    component: BramblePetSpaSite,
  },
  {
    slug: "hollow-pine-stables",
    name: "Hollow Pine Stables",
    category: "Horse Farm & Riding School",
    description: "Classic and calm, like the farm itself: lessons, boarding, summer camp and a gallery, with an easy way to book a trial ride.",
    highlights: ["Program pages", "Camp sign-ups", "Trial lesson booking"],
    accent: "#c8a96a",
    domain: "hollowpinestables.com",
    featured: true,
    component: HollowPineStablesSite,
  },
  { slug: "bellas-italian", name: "Bella's Italian Kitchen", category: "Restaurant", description: "Warm restaurant site with menu and reservations.", highlights: [], accent: "#c0392b", domain: "bellasitalian.com", featured: false, component: BellasItalianSite },
  { slug: "summit-roofing", name: "Summit Roofing Co.", category: "Contractor", description: "Roofing contractor site with services and lead capture.", highlights: [], accent: "#e67e22", domain: "summitroofing.com", featured: false, component: SummitRoofingSite },
  { slug: "corner-bakery", name: "The Corner Bakery", category: "Bakery", description: "Bakery site with daily specials and custom orders.", highlights: [], accent: "#d6336c", domain: "thecornerbakery.com", featured: false, component: CornerBakerySite },
  { slug: "hudson-auto", name: "Hudson Auto Repair", category: "Auto Repair", description: "Auto shop site with service scheduling.", highlights: [], accent: "#0ea5e9", domain: "hudsonauto.com", featured: false, component: HudsonAutoSite },
  { slug: "serenity-spa", name: "Serenity Spa & Wellness", category: "Spa", description: "Spa site with booking and service menu.", highlights: [], accent: "#8b5cf6", domain: "serenityspa.com", featured: false, component: SerenitySite },
  { slug: "crossfit-hudson", name: "CrossFit Hudson Valley", category: "Fitness", description: "Gym site with class schedule and memberships.", highlights: [], accent: "#22c55e", domain: "crossfithudson.com", featured: false, component: CrossFitSite },
];

export const getSampleSite = (slug?: string) => sampleSites.find((s) => s.slug === slug);
