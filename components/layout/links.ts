import type { Group } from "@/data/products";

// group = this link opens the big dropdown menu
export const links: { label: string; href: string; group?: Group }[] = [
  { label: "Men", href: "/men", group: "men" },
  { label: "Women", href: "/women", group: "women" },
  { label: "All shoes", href: "/shop" },
];
