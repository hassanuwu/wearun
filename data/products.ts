// tint = paint for the light parts of the 3D shoe (white keeps the original look), glow = light behind it
export const apexRunner = [
  { color: "Bone", tint: "#ffffff", glow: "#ff5a2a", price: 149 },
  { color: "Cobalt", tint: "#2c5fe6", glow: "#2f6bff", price: 149 },
  { color: "Ember", tint: "#ea3b24", glow: "#ff2d1a", price: 159 },
  { color: "Pine", tint: "#178257", glow: "#12a86b", price: 149 },
  { color: "Blackout", tint: "#24272c", glow: "#b4c3da", price: 169 },
];

export type Group = "men" | "women";

// One card in the store. id is also the name of the picture and the address of its page: /product/drift-sky
export type Product = {
  id: string;
  name: string;
  color: string;
  type: "Running" | "Everyday" | "Training" | "Glow" | "Accessories";
  groups: Group[];
  price: number;
  was?: number; // the old price, only for products on sale
  image: string;
};

// The store shows the types in this order. The photo is for the big tile at the top of the page
const types: { type: Product["type"]; photo: string }[] = [
  { type: "Running", photo: "/images/run/sunset.webp" },
  { type: "Glow", photo: "/images/run/glow.webp" },
  { type: "Everyday", photo: "/images/run/city-blur.webp" },
  { type: "Training", photo: "/images/run/track.webp" },
  { type: "Accessories", photo: "/images/run/mountain-road.webp" },
];

const men: Group[] = ["men"];
const women: Group[] = ["women"];
const both: Group[] = ["men", "women"];

// To add a color: one line here, and a square picture called name-color.webp in public/images/store
// To put a model on sale: lower the price and write the old one in was
const models: { name: string; type: Product["type"]; price: number; was?: number; colors: Record<string, Group[]> }[] = [
  { name: "Drift", type: "Running", price: 129, colors: { Graphite: both, Sky: both, Lilac: women, Coral: women, Mint: women } },
  { name: "Glow High", type: "Glow", price: 139, colors: { Black: both, Red: both, Cobalt: men, Pine: men, Sand: women } },
  { name: "Glow Low", type: "Glow", price: 89, was: 119, colors: { Violet: both, Rose: women } },
  { name: "Court Low", type: "Everyday", price: 119, colors: { White: both, Black: men, Tan: both, Olive: men } },
  { name: "Retro 74", type: "Everyday", price: 74, was: 99, colors: { Navy: men, Clay: both, Butter: women, Sage: both, Sky: women } },
  { name: "Form", type: "Training", price: 109, colors: { Black: both, Slate: men, Forest: men, Rose: women } },
  { name: "Night Cap", type: "Accessories", price: 29, colors: { Black: both, White: both, Navy: both, Olive: both } },
  { name: "Shades", type: "Accessories", price: 44, was: 59, colors: { Black: both } },
];

const products: Product[] = [
  ...apexRunner.map(({ color, price }): Product => {
    const id = `apex-${color.toLowerCase()}`;
    return { id, name: "Apex Runner", color, type: "Running", groups: both, price, image: `/images/${id}.webp` };
  }),
  ...models.flatMap(({ colors, ...model }) =>
    Object.entries(colors).map(([color, groups]): Product => {
      const id = `${model.name} ${color}`.toLowerCase().replaceAll(" ", "-");
      return { ...model, id, color, groups, image: `/images/store/${id}.webp` };
    }),
  ),
];

export const productById = (id: string) => products.find((product) => product.id === id);

// The Apex pictures have no background, so they need a floor color and air around them
export const isCutout = ({ image }: Product) => image.startsWith("/images/apex");

// The products of one group, in the order of the types list. No group means everything
export function productsFor(group?: Group) {
  return types.flatMap(({ type }) =>
    products.filter((product) => product.type === type && (!group || product.groups.includes(group))),
  );
}

// The types that have at least one product in this group, with the ?type= part of their link
export function typesFor(group?: Group) {
  const own = productsFor(group);
  return types
    .filter(({ type }) => own.some((product) => product.type === type))
    .map(({ type, photo }) => ({ type, photo, query: `?type=${type.toLowerCase()}` }));
}
