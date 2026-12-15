import { typesFor, type Group } from "@/data/products";

// group = this link opens the big dropdown menu
type NavLink = { label: string; href: string; group?: Group };

export const groupLinks: NavLink[] = [
  { label: "Men", href: "/men", group: "men" },
  { label: "Women", href: "/women", group: "women" },
];
export const typeLinks: NavLink[] = typesFor().map(({ type, query }) => ({ label: type, href: `/shop${query}#products` }));
export const saleLink: NavLink = { label: "Sale", href: "/shop?type=sale#products" };

const shopLink: NavLink = { label: "Shop", href: "/shop" };

// The row in the middle of the navbar and the full screen menu. A new label also needs a photo in FullMenu.tsx
export const links = [shopLink, ...groupLinks, ...typeLinks, saleLink];

// In the black bar at the top and again at the top of the footer. The pages are in data/info.ts
export const serviceLinks: NavLink[] = [
  { label: "Find a Store", href: "/info/stores" },
  { label: "Help", href: "/info/help" },
  { label: "Join Us", href: "/info/membership" },
  { label: "Sign In", href: "/info/membership" },
];
