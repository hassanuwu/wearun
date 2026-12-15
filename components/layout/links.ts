import { typesFor, type Group } from "@/data/products";

// group = this link opens the big dropdown menu
type NavLink = { label: string; href: string; group?: Group };

export const groupLinks: NavLink[] = [
  { label: "Men", href: "/men", group: "men" },
  { label: "Women", href: "/women", group: "women" },
];
export const typeLinks: NavLink[] = typesFor().map(({ type, query }) => ({ label: type, href: `/shop${query}#products` }));
export const saleLink: NavLink = { label: "Sale", href: "/shop?type=sale#products" };

// The row in the middle of the navbar
export const links = [...groupLinks, ...typeLinks, saleLink];
