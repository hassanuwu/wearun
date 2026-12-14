// The parts explained while you scroll past the shop screen. Each name also fills the screen behind the shoe, so a new
// one needs its letters in lib/lettering.ts. side = the bottom corner the text sits in on a wide screen
export const parts = [
  { name: "Foam", text: "38 mm of soft foam under your heel. It takes the hit, then throws you forward.", side: "right" },
  { name: "Carbon", text: "One stiff carbon plate, heel to toe. It bends when you land and snaps back when you push.", side: "left" },
  { name: "Grip", text: "4 mm rubber lugs. They hold on to wet road and loose gravel.", side: "right" },
  { name: "Knit", text: "Open knit over the toes lets the heat out. The whole shoe weighs 185 g.", side: "left" },
] as const;

// Scroll timing, shared by the text and the 3D shoe so they always move together
export const FIRST_PART = 2.2;
export const PART_LENGTH = 2.1;
export const STORY_LENGTH = FIRST_PART + parts.length * PART_LENGTH + 1.2;
