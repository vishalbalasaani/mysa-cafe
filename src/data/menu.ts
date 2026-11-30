export type MenuCategory =
  | "All"
  | "Hot Coffee"
  | "Iced Coffee"
  | "Signature"
  | "Non-Coffee";

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  "All",
  "Hot Coffee",
  "Iced Coffee",
  "Signature",
  "Non-Coffee",
] as const;

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  /** Configurable sample price in Indian Rupees (₹) until final menu pricing is confirmed. */
  samplePriceInr: number;
  primaryCategory: Exclude<MenuCategory, "All">;
  categories: readonly Exclude<MenuCategory, "All">[];
  vessel: "cup" | "glass";
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
}

export const MENU_SECTION_CONTENT = {
  eyebrow: "OUR MENU",
  heading: "Coffee Collection",
  supportingText:
    "Discover thoughtfully prepared coffee, from familiar favourites to signature creations.",
  pricingNote: "Sample prices shown in INR (₹) until confirmed.",
  emptyCategoryNote: "Non-coffee selections will be added soon.",
} as const;

/**
 * Editable MYSA CAFÉ menu collection (10 curated coffee creations).
 * Transparent PNG cutouts sit directly on the café table in the menu scene.
 */
export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Rich espresso topped with steamed milk and creamy foam.",
    samplePriceInr: 190,
    primaryCategory: "Hot Coffee",
    categories: ["Hot Coffee"],
    vessel: "cup",
    imageSrc: "/images/menu/01-cappuccino.png",
    imageAlt:
      "Cappuccino with rosette latte art in a matte mocha-brown MYSA CAFÉ ceramic cup",
    width: 593,
    height: 496,
  },
  {
    id: "cafe-latte",
    name: "Café Latte",
    description: "Smooth espresso blended with warm, creamy steamed milk.",
    samplePriceInr: 200,
    primaryCategory: "Hot Coffee",
    categories: ["Hot Coffee"],
    vessel: "cup",
    imageSrc: "/images/menu/02-cafe-latte.png",
    imageAlt:
      "Café Latte with heart latte art in a matte mocha-brown MYSA CAFÉ ceramic cup",
    width: 593,
    height: 496,
  },
  {
    id: "americano",
    name: "Americano",
    description: "Bold espresso poured over hot water for a clean finish.",
    samplePriceInr: 170,
    primaryCategory: "Hot Coffee",
    categories: ["Hot Coffee"],
    vessel: "cup",
    imageSrc: "/images/menu/03-americano.png",
    imageAlt:
      "Hot black Americano with golden crema in a matte mocha-brown MYSA CAFÉ ceramic cup",
    width: 593,
    height: 496,
  },
  {
    id: "cafe-mocha",
    name: "Café Mocha",
    description: "Espresso mixed with rich dark chocolate and steamed milk.",
    samplePriceInr: 220,
    primaryCategory: "Hot Coffee",
    categories: ["Hot Coffee"],
    vessel: "cup",
    imageSrc: "/images/menu/04-cafe-mocha.png",
    imageAlt:
      "Café Mocha with cocoa dusting in a matte mocha-brown MYSA CAFÉ ceramic cup",
    width: 592,
    height: 496,
  },
  {
    id: "flat-white",
    name: "Flat White",
    description: "Double shot espresso folded into silky steamed milk.",
    samplePriceInr: 200,
    primaryCategory: "Hot Coffee",
    categories: ["Hot Coffee"],
    vessel: "cup",
    imageSrc: "/images/menu/05-flat-white.png",
    imageAlt:
      "Flat White with minimalist tulip microfoam in a matte mocha-brown MYSA CAFÉ ceramic cup",
    width: 593,
    height: 496,
  },
  {
    id: "spanish-latte",
    name: "Spanish Latte",
    description: "Chilled espresso swirled with fresh and sweet condensed milk.",
    samplePriceInr: 240,
    primaryCategory: "Signature",
    categories: ["Signature", "Iced Coffee"],
    vessel: "glass",
    imageSrc: "/images/menu/06-spanish-latte.png",
    imageAlt:
      "Iced Spanish Latte with marbled condensed milk layers in a transparent MYSA CAFÉ glass",
    width: 401,
    height: 572,
  },
  {
    id: "caramel-latte",
    name: "Caramel Latte",
    description: "Creamy espresso latte finished with sweet golden caramel.",
    samplePriceInr: 230,
    primaryCategory: "Hot Coffee",
    categories: ["Hot Coffee", "Signature"],
    vessel: "cup",
    imageSrc: "/images/menu/07-caramel-latte.png",
    imageAlt:
      "Caramel Latte with caramel drizzle in a matte mocha-brown MYSA CAFÉ ceramic cup",
    width: 593,
    height: 496,
  },
  {
    id: "classic-iced-coffee",
    name: "Classic Iced Coffee",
    description: "Chilled espresso blended with cold milk over crystal ice.",
    samplePriceInr: 210,
    primaryCategory: "Iced Coffee",
    categories: ["Iced Coffee"],
    vessel: "glass",
    imageSrc: "/images/menu/08-classic-iced-coffee.png",
    imageAlt:
      "Classic Iced Coffee blended with milk over ice in a transparent MYSA CAFÉ glass",
    width: 401,
    height: 573,
  },
  {
    id: "vietnamese-iced-coffee",
    name: "Vietnamese Iced Coffee",
    description: "Strong dark roast poured over ice and sweet condensed milk.",
    samplePriceInr: 230,
    primaryCategory: "Signature",
    categories: ["Signature", "Iced Coffee"],
    vessel: "glass",
    imageSrc: "/images/menu/09-vietnamese-iced-coffee.png",
    imageAlt:
      "Vietnamese Iced Coffee with layered condensed milk over ice in a transparent MYSA CAFÉ glass",
    width: 402,
    height: 573,
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    description: "Slow-steeped smooth black coffee served chilled over ice.",
    samplePriceInr: 210,
    primaryCategory: "Iced Coffee",
    categories: ["Iced Coffee", "Signature"],
    vessel: "glass",
    imageSrc: "/images/menu/10-cold-brew.png",
    imageAlt:
      "Pure black Cold Brew over clear ice cubes in a transparent MYSA CAFÉ glass",
    width: 401,
    height: 572,
  },
] as const;
