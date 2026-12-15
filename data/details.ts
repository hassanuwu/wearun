import type { Product } from "./products";

// One row of the size guide. cm is the length of your foot
export const shoeSizes = [
  { men: "4", women: "5.5", eu: "36", cm: "23" },
  { men: "5", women: "6.5", eu: "37.5", cm: "23.5" },
  { men: "6", women: "7.5", eu: "38.5", cm: "24" },
  { men: "7", women: "8.5", eu: "40", cm: "25" },
  { men: "8", women: "9.5", eu: "41", cm: "26" },
  { men: "9", women: "10.5", eu: "42.5", cm: "27" },
  { men: "10", women: "11.5", eu: "44", cm: "28" },
  { men: "11", women: "12.5", eu: "45", cm: "29" },
  { men: "12", women: "13.5", eu: "46", cm: "30" },
  { men: "13", women: "14.5", eu: "47.5", cm: "31" },
];

type Details = {
  kind: string; // goes after "Men's", like "Men's racing shoes"
  text: string;
  points: string[];
  fit: string;
  sizes?: string[]; // only for things that are not shoes
  soldOut: string[]; // for shoes: the men's size
};

// Everything the product page tells about a model. The key is the product name
const details: Record<string, Details> = {
  "Apex Runner": {
    kind: "racing shoes",
    text: "Our lightest way to go far. A carbon plate inside soft foam pushes you forward with every step, and the gum heel holds on when the road turns to gravel.",
    points: [
      "185 g in size M 9",
      "Full-length carbon plate",
      "38 mm of foam under the heel",
      "Open knit on top that lets heat out",
      "Gum rubber where your heel lands",
    ],
    fit: "Fits true to size and close to the foot. Between two sizes? Take the bigger one.",
    soldOut: ["4", "12"],
  },
  Drift: {
    kind: "running shoes",
    text: "The shoe for every day of the week. Thick, soft foam takes the hard out of the road, so tomorrow's run feels as easy as today's.",
    points: [
      "Thick foam with a curved side wall",
      "One-piece knit with air holes over the toes",
      "Pull loop at the heel",
      "Rubber under the heel and toes",
    ],
    fit: "Fits true to size, with a little extra room at the toes.",
    soldOut: ["5", "13"],
  },
  "Glow High": {
    kind: "light-up high tops",
    text: "Made for after dark. A line of lights runs all the way around the sole, and the strap keeps the high collar locked in place.",
    points: ["Lights all around the sole", "Ankle strap over the laces", "High padded collar", "Smooth, easy to wipe upper"],
    fit: "Fits a little big. Between two sizes? Take the smaller one.",
    soldOut: ["6", "11"],
  },
  "Glow Low": {
    kind: "light-up shoes",
    text: "A clean white shoe by day. At night the sole lights up and everyone knows where you are.",
    points: ["Lights all around the sole", "Low collar, easy to pull on", "White upper that goes with everything", "Air holes over the toes"],
    fit: "Fits a little big. Between two sizes? Take the smaller one.",
    soldOut: ["7"],
  },
  "Court Low": {
    kind: "everyday shoes",
    text: "As simple as a shoe gets. Smooth sides, flat laces and a gum sole, with nothing on it that does not need to be there.",
    points: ["Smooth upper with almost no seams", "Gum sole stitched all around", "Soft lining in a warm tan", "Flat cotton laces"],
    fit: "Fits true to size. It gets softer after a few days.",
    soldOut: ["5", "10"],
  },
  "Retro 74": {
    kind: "everyday shoes",
    text: "The shape of an old track shoe, made for walking around town. Slim, light and low to the ground.",
    points: ["Suede-look toe and heel", "Thin gum sole", "Cream laces and lining", "Slim shape from the seventies"],
    fit: "Slim fit. Wide feet? Take one size more than usual.",
    soldOut: ["8", "13"],
  },
  Form: {
    kind: "training shoes",
    text: "For the gym, the class and the way there. A flat, steady sole keeps you planted when you lift, and the knit moves with you when you jump.",
    points: ["Flat and steady sole", "Two-tone knit", "Firm cup around the heel", "Pull loop at the heel"],
    fit: "Fits true to size and holds the middle of your foot.",
    soldOut: ["4", "11"],
  },
  "Night Cap": {
    kind: "cap",
    text: "A clean cap with a flat brim. No logo, no noise.",
    points: ["Six panels with small air holes", "Flat brim", "Firm front that keeps its shape", "Strap at the back"],
    fit: "S/M is for 54 to 57 cm around your head, L/XL is for 58 to 61 cm.",
    sizes: ["S/M", "L/XL"],
    soldOut: [],
  },
  Shades: {
    kind: "sunglasses",
    text: "Small oval glasses for early sun and late nights.",
    points: ["Thin metal frame", "Dark gray lenses", "Soft nose pads"],
    fit: "One size, 138 mm wide.",
    sizes: ["One size"],
    soldOut: [],
  },
};

export function detailsFor({ name }: Product) {
  const found = details[name];
  if (!found) throw new Error(`No details for "${name}". Add it to data/details.ts`);
  return found;
}

// The line above the name, like "Men's and women's running shoes"
export function kindOf(product: Product) {
  const { kind, sizes } = detailsFor(product);
  const who = sizes ? "" : `${product.groups.join("'s and ")}'s `;
  const line = who + kind;
  return line[0].toUpperCase() + line.slice(1);
}

// The size buttons of one product. Shoes for both show both numbers, like "M 8 / W 9.5"
export function sizesFor(product: Product) {
  const { sizes, soldOut } = detailsFor(product);
  if (sizes) return sizes.map((label) => ({ label, gone: false }));

  const forMen = product.groups.includes("men");
  const forWomen = product.groups.includes("women");
  return shoeSizes
    .filter(({ men }) => (forWomen || Number(men) >= 6) && (forMen || Number(men) <= 10))
    .map(({ men, women }) => ({
      label: [forMen && `M ${men}`, forWomen && `W ${women}`].filter(Boolean).join(" / "),
      gone: soldOut.includes(men),
    }));
}

export type Picture = {
  src: string;
  alt: string;
  wide?: boolean; // takes the full width of the gallery
  cutout?: boolean; // no background, so it needs a floor color and air around it
  glow?: string; // a dark picture with light in this color
  closeUp?: { x: number; y: number }; // zooms in on this spot, in percent
};

// The pictures on the product page. Only the Apex Runner has a glow and real photos from every side,
// because it is our own 3D shoe. The others show one photo and two close views of it
export function picturesFor({ name, color, image, type }: Product, glow?: string): Picture[] {
  const title = `${name} in ${color}`;

  if (!glow) {
    const y = type === "Glow" ? 62 : 55;
    return [
      { src: image, alt: title, wide: true },
      { src: image, alt: `${title}, close view of the left side`, closeUp: { x: 24, y } },
      { src: image, alt: `${title}, close view of the right side`, closeUp: { x: 78, y } },
    ];
  }

  const angle = (view: string) => `/images/apex/${color.toLowerCase()}-${view}.webp`;
  const pictures: Picture[] = [
    { src: image, alt: title, wide: true, cutout: true, glow },
    { src: angle("side"), alt: `${title}, from the side`, cutout: true },
    { src: angle("heel"), alt: `${title}, the heel`, cutout: true },
    { src: angle("sole"), alt: `${title}, the sole`, cutout: true },
    { src: angle("side"), alt: `${title}, close view of the knit`, cutout: true, closeUp: { x: 36, y: 52 } },
  ];
  // Our campaign photo shows the black one
  if (color === "Blackout") pictures.push({ src: "/images/campaign/rain.webp", alt: `${title} on a wet street at night`, wide: true });
  return pictures;
}
