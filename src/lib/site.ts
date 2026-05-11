/**
 * Mayyar AI Studio — central site config.
 * Single source of truth for: site metadata, navigation, services, credibility,
 * testimonials, and the Calendly + lead-form identifiers.
 *
 * Change the Calendly URL once here and every CTA on the site updates.
 */

export const SITE = {
  name: "Mayyar AI Studio",
  founder: "Mayyar Al-Sharqawi",
  role: "AI Product Visuals & Video Ad Creator",
  tagline: "AI product visuals & short-form video ads, finished in days.",
  description:
    "An AI-powered creative studio for DTC brands and SaaS startups. Productized pricing on product visuals, ad sprints, and monthly social content — built with AI, polished by hand, shipped in 3–5 days.",
  url: "https://mayyar.studio",
  email: "",
  calendly: "https://calendly.com/mayyar/intro-call",
  leadFormName: "free-ai-mock",
  social: {
    upwork: "https://www.upwork.com/freelancers/mayyaralsharqawi",
    linkedin: "https://www.linkedin.com/in/mayyarz",
    whatsapp: "https://wa.link/ubge62",
  },
  award: "Top Rated · 100% JSS · $2K+ earned on Upwork",
} as const;

export const NAV = [
  { label: "Services", href: "/#services" },
  { label: "Case studies", href: "/#case-studies" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
] as const;

export const CREDIBILITY = [
  { value: "Top Rated", label: "on Upwork" },
  { value: "100%", label: "Job Success Score" },
  { value: "$2K+", label: "earned · 15+ clients" },
  { value: "3–5", label: "day turnaround" },
] as const;

export interface Service {
  id: string;
  name: string;
  price: string;
  cadence: "fixed" | "/month";
  turnaround: string;
  pitch: string;
  forWho: string;
  deliverables: string[];
  notIncluded: string[];
  bestFor: string;
  badge?: string;
  accent: "terracotta" | "sage" | "gold";
}

export const SERVICES: Service[] = [
  {
    id: "product-pack",
    name: "AI Product Pack",
    price: "$400",
    cadence: "fixed",
    turnaround: "3-day delivery",
    pitch:
      "Ten polished, on-brand product visuals built with AI — hero shots, lifestyle scenes, ad-ready model images. Shot day in your inbox, without the shoot day.",
    forWho:
      "DTC brands launching or refreshing a product line — skincare, supplements, fashion, accessories.",
    deliverables: [
      "10 product images (4 hero · 3 lifestyle · 3 model)",
      "1080×1350, 1080×1080, 1920×1080 export sizes",
      "1 round of revisions",
      "Print-resolution master files",
    ],
    notIncluded: [
      "No physical photoshoot (fully AI-generated)",
      ".PSD source files billed separately on request",
    ],
    bestFor: "Catalog refresh · Amazon A+ · DTC product pages",
    accent: "terracotta",
  },
  {
    id: "ad-sprint",
    name: "AI Ad Sprint",
    price: "$700",
    cadence: "fixed",
    turnaround: "5-day delivery",
    pitch:
      "Three short-form video ads built with AI video, motion design and tight copy hooks. Meta-ready, TikTok-ready, paid-creative-ready.",
    forWho:
      "DTC brands and SaaS startups running paid social — Meta, TikTok, Reels, Shorts.",
    deliverables: [
      "3 vertical (9:16) ad cuts · 1 horizontal master",
      "3 hook variants per ad (for A/B testing)",
      "Captions, sound design, kinetic type",
      "1 round of revisions per cut",
    ],
    notIncluded: [
      "No paid-ad management or media spend",
      "Talent licensing for real-person UGC sourced separately",
    ],
    bestFor: "Launch campaign · creative refresh · winning-ad iteration",
    badge: "Most popular",
    accent: "sage",
  },
  {
    id: "social-retainer",
    name: "Social Content Retainer",
    price: "$500",
    cadence: "/month",
    turnaround: "weekly delivery",
    pitch:
      "A done-for-you monthly content engine: 12 on-brand statics + 4 short videos every month. Built with AI, polished by hand, scheduled to a content calendar.",
    forWho:
      "DTC brands and startups that need consistent feed presence without hiring in-house.",
    deliverables: [
      "12 static posts (monthly)",
      "4 short-form videos (Reels / TikTok / Shorts)",
      "Content calendar (Notion or Sheets)",
      "Async Slack/email support",
    ],
    notIncluded: [
      "No copywriting strategy beyond captions",
      "No community management",
      "No ad-spend management",
    ],
    bestFor: "Brand consistency · feed growth · long-term content engine",
    accent: "gold",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  accent?: "terracotta" | "sage" | "gold";
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Mayyar turned around a full month of AI-generated social content in less than a week. The quality looked like a studio shoot — and we paid a fraction of what we'd budgeted.",
    author: "Twig Tech",
    role: "Ongoing retainer client",
    accent: "terracotta",
  },
  {
    quote:
      "The product images Mayyar generated looked like a full photoshoot. We used them on Amazon, on Meta, on our landing page — they outperformed our previous catalog by 2× on click-through.",
    author: "DTC Skincare brand",
    role: "Spec engagement (composite)",
    accent: "sage",
  },
  {
    quote:
      "Top Rated on Upwork with 100% Job Success Score across 15+ clients. The platform credential the studio is built on.",
    author: "Upwork",
    role: "Platform credential",
    accent: "gold",
  },
];

export interface PillarTag {
  label: string;
  accent: "terracotta" | "sage" | "gold" | "neutral";
}

export const STRIP_KEYWORDS: PillarTag[] = [
  { label: "AI Product Visuals", accent: "terracotta" },
  { label: "Short-form Video Ads", accent: "sage" },
  { label: "Brand-led Motion", accent: "gold" },
  { label: "Productized Pricing", accent: "neutral" },
  { label: "3–5 Day Delivery", accent: "terracotta" },
  { label: "Studio-grade Polish", accent: "sage" },
  { label: "Built with AI · Finished by Hand", accent: "gold" },
];
