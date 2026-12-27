import italian from "@/assets/site/italian.webp";
import bakery from "@/assets/site/bakery.webp";
import roofing from "@/assets/site/roofing.webp";
import auto from "@/assets/site/auto.webp";
import spa from "@/assets/site/spa.webp";

export const PHONE = "914-471-0267";
export const EMAIL = "wyattswebsites@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/wyattjgierer";

export type TradeId = "restaurant" | "bakery" | "contractor" | "landscaper" | "auto" | "salon";

export interface Trade {
  id: TradeId;
  label: string;
  /** Used in the message we pre-write for the contact form. */
  noun: string;
  headline: string;
  line: string;
  button: string;
  links: [string, string, string];
  photo?: string;
}

export const trades: Trade[] = [
  { id: "restaurant", label: "Restaurant", noun: "a restaurant", headline: "Dinner tonight?", line: "Good food, close to home.", button: "Reserve a table", links: ["Menu", "Hours", "Directions"], photo: italian },
  { id: "bakery", label: "Bakery", noun: "a bakery", headline: "Fresh out of the oven.", line: "Bread, pastry and cakes baked here every morning.", button: "Order for pickup", links: ["Today", "Cakes", "Visit"], photo: bakery },
  { id: "contractor", label: "Contractor", noun: "a contracting business", headline: "Built right the first time.", line: "Roofs, siding and repairs for local homes.", button: "Get a free estimate", links: ["Services", "Projects", "Call"], photo: roofing },
  { id: "landscaper", label: "Landscaper", noun: "a landscaping business", headline: "Your yard, handled.", line: "Mowing, cleanups, planting and tree work.", button: "Get a quote", links: ["Services", "Towns", "Call"] },
  { id: "auto", label: "Auto shop", noun: "an auto shop", headline: "Fixed and explained.", line: "Honest repairs from people who show you the part.", button: "Book a repair", links: ["Repairs", "Tires", "Call"], photo: auto },
  { id: "salon", label: "Salon or spa", noun: "a salon", headline: "Take an hour for yourself.", line: "Hair, skin and massage by appointment.", button: "Book online", links: ["Services", "Gift cards", "Visit"], photo: spa },
];

export type OfferId = "starter" | "business" | "care" | "social" | "calls" | "reviews" | "assistant";

export interface Offer {
  id: OfferId;
  name: string;
  summary: string;
  once?: number;
  monthly?: number;
  includes: string[];
  note?: string;
}

export const offers: Offer[] = [
  { id: "starter", name: "Starter website", summary: "A new site, or a rebuild of an old one", once: 399, includes: ["3 to 5 custom pages", "Looks great on phones", "Contact form or booking link", "Basic SEO and Google setup, so people nearby can find you", "Connected to your own domain", "2 rounds of changes"] },
  { id: "business", name: "Business website", summary: "A bigger site built to bring in calls", once: 499, includes: ["Everything in Starter", "Up to 8 pages", "Custom design and layout", "Speed optimization", "First month of Website care free", "4 rounds of changes"] },
  { id: "care", name: "Website care", summary: "Hosting, updates and small changes", monthly: 39, includes: ["Hosting", "Updates and security checks", "Small text and photo changes", "Monthly check-in"] },
  { id: "social", name: "Social media", summary: "I run your pages so they stay active", monthly: 149, includes: ["2 platforms", "12 posts a month", "Captions and scheduling", "Short-form video editing for Reels and TikTok", "Monthly results report"] },
  { id: "calls", name: "Missed-call text-back", summary: "Callers get a text within a minute", once: 149, monthly: 39, includes: ["Works with your current phone number", "Text includes your booking link", "Answers common questions", "Texting registration handled for you", "Replies show up in one simple app"], note: "The texting app runs about $21 a month, paid to it directly." },
  { id: "reviews", name: "Google review help", summary: "More reviews, and a reply to every one", once: 99, monthly: 49, includes: ["Review link and QR code for your counter", "Ready-to-send review request message", "Replies written for every new review", "You approve replies to bad reviews", "Monthly check of your Google listing"] },
  { id: "assistant", name: "AI assistant setup", summary: "Simple AI tools, and training to use them", once: 199, includes: ["Website chat that answers common customer questions", "AI help writing emails, replies and posts", "Online booking or quote requests", "Hands-on training for you and your staff", "2 weeks of follow-up support"] },
];

export const priceText = (o: Pick<Offer, "once" | "monthly">) =>
  [o.once && `$${o.once}`, o.monthly && `$${o.monthly} a month`].filter(Boolean).join(" + ");

/** Adds up a selection, including the two package deals. */
export const total = (picked: OfferId[]) => {
  const has = (...ids: OfferId[]) => ids.every((i) => picked.includes(i));
  const chosen = offers.filter((o) => picked.includes(o.id));
  let once = chosen.reduce((n, o) => n + (o.once ?? 0), 0);
  let monthly = chosen.reduce((n, o) => n + (o.monthly ?? 0), 0);
  const deals: { name: string; saves: string }[] = [];
  if (has("starter", "care", "social")) {
    monthly -= 9;
    deals.push({ name: "Full package", saves: "-$9 a month" });
  }
  if (has("calls", "reviews")) {
    once -= 49;
    monthly -= 9;
    deals.push({ name: "Calls and reviews together", saves: "-$49, -$9 a month" });
  }
  return { chosen, once, monthly, deals };
};
