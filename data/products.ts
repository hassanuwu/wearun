// tint = paint for the light parts of the 3D shoe (white keeps the original look), glow = light behind it
export const apexRunner = [
  { color: "Bone", tint: "#ffffff", glow: "#ff5a2a", price: 149 },
  { color: "Cobalt", tint: "#2c5fe6", glow: "#2f6bff", price: 149 },
  { color: "Ember", tint: "#ea3b24", glow: "#ff2d1a", price: 159 },
  { color: "Pine", tint: "#178257", glow: "#12a86b", price: 149 },
  { color: "Blackout", tint: "#24272c", glow: "#b4c3da", price: 169 },
];

export type Group = "men" | "women";

// One card in the store. id is also the name of the picture and the place a menu link jumps to
export type Shoe = {
  id: string;
  name: string;
  color: string;
  type: "Running" | "Everyday" | "Training";
  groups: Group[];
  price: number;
  image: string;
};

// The store shows the types in this order. The photo is for the big tile at the top of the page
const types: { type: Shoe["type"]; photo: string }[] = [
  { type: "Running", photo: "/images/run/sunset.webp" },
  { type: "Everyday", photo: "/images/run/city-blur.webp" },
  { type: "Training", photo: "/images/run/track.webp" },
];

const shoes: Shoe[] = [
  ...apexRunner.map(({ color, price }): Shoe => {
    const id = `apex-${color.toLowerCase()}`;
    return { id, name: "Apex Runner", color, type: "Running", groups: ["men", "women"], price, image: `/images/${id}.webp` };
  }),
  { id: "drift-lilac", name: "Drift", color: "Lilac", type: "Running", groups: ["women"], price: 129, image: "/images/shoes/drift-lilac.webp" },
  { id: "court-white", name: "Court Low", color: "Warm White", type: "Everyday", groups: ["men"], price: 119, image: "/images/shoes/court-white.webp" },
  { id: "retro-butter", name: "Retro 74", color: "Butter", type: "Everyday", groups: ["women"], price: 99, image: "/images/shoes/retro-butter.webp" },
  { id: "form-rose", name: "Form", color: "Rose", type: "Training", groups: ["women"], price: 109, image: "/images/shoes/form-rose.webp" },
];

// The shoes of one group, in the order of the types list. No group means everything
export function shoesFor(group?: Group) {
  return types.flatMap(({ type }) =>
    shoes.filter((shoe) => shoe.type === type && (!group || shoe.groups.includes(group))),
  );
}

// The types that have at least one shoe in this group, with the ?type= part of their link
export function typesFor(group?: Group) {
  const own = shoesFor(group);
  return types
    .filter(({ type }) => own.some((shoe) => shoe.type === type))
    .map(({ type, photo }) => ({ type, photo, query: `?type=${type.toLowerCase()}` }));
}
