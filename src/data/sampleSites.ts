import { lazy, type ComponentType } from "react";
import oldStoneDeliImg from "@/assets/site/samples/old-stone-deli.webp";
import ridgelineTreeImg from "@/assets/site/samples/ridgeline-tree.webp";
import bramblePetSpaImg from "@/assets/site/samples/bramble-pet-spa.webp";
import hollowPineStablesImg from "@/assets/site/samples/hollow-pine-stables.webp";
import bellasItalianImg from "@/assets/site/samples/bellas-italian.webp";
import summitRoofingImg from "@/assets/site/samples/summit-roofing.webp";
import cornerBakeryImg from "@/assets/site/samples/corner-bakery.webp";
import hudsonAutoImg from "@/assets/site/samples/hudson-auto.webp";
import serenitySpaImg from "@/assets/site/samples/serenity-spa.webp";
import crossfitHudsonImg from "@/assets/site/samples/crossfit-hudson.webp";

// Each sample loads only when someone opens it.
const SummitRoofingSite = lazy(() => import("@/components/examples/SummitRoofingSite"));
const BellasItalianSite = lazy(() => import("@/components/examples/BellasItalianSite"));
const CrossFitSite = lazy(() => import("@/components/examples/CrossFitSite"));
const SerenitySite = lazy(() => import("@/components/examples/SerenitySite"));
const HudsonAutoSite = lazy(() => import("@/components/examples/HudsonAutoSite"));
const CornerBakerySite = lazy(() => import("@/components/examples/CornerBakerySite"));
const OldStoneDeliSite = lazy(() => import("@/components/examples/OldStoneDeliSite"));
const RidgelineTreeSite = lazy(() => import("@/components/examples/RidgelineTreeSite"));
const BramblePetSpaSite = lazy(() => import("@/components/examples/BramblePetSpaSite"));
const HollowPineStablesSite = lazy(() => import("@/components/examples/HollowPineStablesSite"));

export interface SampleSite {
  slug: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  accent: string;
  domain: string;
  featured: boolean;
  /** Shorter name for the 3D sign. */
  sign?: string;
  /** Screenshot of its homepage (open it with ?preview=1 to retake). */
  image: string;
  component: ComponentType;
}

export const sampleSites: SampleSite[] = [
  {
    slug: "old-stone-deli",
    sign: "Old Stone Deli",
    name: "Old Stone Deli & Market",
    category: "Deli & Café",
    description: "A neighborhood deli near the train: today's specials board, the full menu, catering trays and a call-ahead button front and center.",
    highlights: ["Call-ahead ordering", "Daily specials board", "Catering quotes"],
    accent: "#b3261e",
    domain: "oldstonedeli.com",
    featured: true,
    image: oldStoneDeliImg, component: OldStoneDeliSite,
  },
  {
    slug: "ridgeline-tree",
    sign: "Ridgeline Tree",
    name: "Ridgeline Tree & Landscape",
    category: "Tree Service & Landscaping",
    description: "Bold and built to get the phone ringing: services, a free estimate form, how it works, and the towns the crew covers.",
    highlights: ["Free estimate form", "Click-to-call", "Service area"],
    accent: "#a3e635",
    domain: "ridgelinetree.com",
    featured: true,
    image: ridgelineTreeImg, component: RidgelineTreeSite,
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
    image: bramblePetSpaImg, component: BramblePetSpaSite,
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
    image: hollowPineStablesImg, component: HollowPineStablesSite,
  },
  { slug: "bellas-italian", name: "Bella's Italian Kitchen", category: "Restaurant", description: "Candlelight up front, then the menu and a way to reserve a table.", highlights: [], accent: "#c0392b", domain: "bellasitalian.com", featured: false, image: bellasItalianImg, component: BellasItalianSite },
  { slug: "summit-roofing", name: "Summit Roofing Co.", category: "Contractor", description: "Services, recent jobs and a free estimate button that is always in reach.", highlights: [], accent: "#e67e22", domain: "summitroofing.com", featured: false, image: summitRoofingImg, component: SummitRoofingSite },
  { slug: "corner-bakery", name: "The Corner Bakery", category: "Bakery", description: "What came out of the oven today, plus custom cake orders.", highlights: [], accent: "#d6336c", domain: "thecornerbakery.com", featured: false, image: cornerBakeryImg, component: CornerBakerySite },
  { slug: "hudson-auto", name: "Hudson Auto Repair", category: "Auto Repair", description: "Upfront prices and a quick way to schedule service.", highlights: [], accent: "#0ea5e9", domain: "hudsonauto.com", featured: false, image: hudsonAutoImg, component: HudsonAutoSite },
  { slug: "serenity-spa", name: "Serenity Spa & Wellness", category: "Spa", description: "A calm page with treatments, packages and booking.", highlights: [], accent: "#8b5cf6", domain: "serenityspa.com", featured: false, image: serenitySpaImg, component: SerenitySite },
  { slug: "crossfit-hudson", name: "CrossFit Hudson Valley", category: "Fitness", description: "Class schedule, memberships and a free first class.", highlights: [], accent: "#22c55e", domain: "crossfithudson.com", featured: false, image: crossfitHudsonImg, component: CrossFitSite },
];

export const getSampleSite = (slug?: string) => sampleSites.find((s) => s.slug === slug);
