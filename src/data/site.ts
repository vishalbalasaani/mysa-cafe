export type SectionId = "home" | "about" | "menu" | "gallery" | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export const SITE_BRAND = "MYSA CAFÉ" as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About Us", href: "#about" },
  { id: "menu", label: "Menu", href: "#menu" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

/**
 * Hero CTA targets.
 *
 * - "Explore Our Coffee" smoothly scrolls to `#menu`.
 * - "Our Story" smoothly scrolls to `#about`.
 */
export const HERO_CONTENT = {
  eyebrow: "SPECIALTY COFFEE",
  headlineLines: {
    first: "Coffee,",
    second: "Crafted with",
    third: "Passion.",
  },
  description:
    "From carefully selected beans to the perfect pour, discover coffee made with passion, precision and care.",
  primaryCta: {
    label: "Explore Our Coffee",
    href: "#menu" as const,
  },
  secondaryCta: {
    label: "Our Story",
    href: "#about" as const,
  },
} as const;

export const ABOUT_CONTENT = {
  eyebrow: "OUR STORY",
  heading: "More Than Just Coffee.",
  description:
    "At MYSA CAFÉ, we believe great coffee is an experience worth slowing down for. From the aroma of freshly ground beans to the first sip of your favourite brew, every detail matters. We're here to bring together thoughtful coffee, genuine hospitality and moments worth enjoying.",
} as const;

export const GALLERY_CONTENT = {
  eyebrow: "OUR SPACE",
  heading: "Moments at MYSA.",
  supportingText:
    "A glimpse into our coffee, our space and the little moments that make every visit special.",
  emptyStateNote:
    "Photography from MYSA CAFÉ will appear here once curated images are added.",
} as const;

export const CONTACT_CONTENT = {
  eyebrow: "CONTACT",
  heading: "Come Say Hello.",
  supportingText: "We would love to welcome you.",
} as const;
