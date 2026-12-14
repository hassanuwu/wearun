// The parts explained while you scroll past the shop screen
export const parts = [
  { name: "Soft foam", text: "38 mm under your heel. It takes the hit, then throws you forward." },
  { name: "Carbon plate", text: "One stiff sheet, heel to toe. It bends when you land and snaps back when you push." },
  { name: "Rubber grip", text: "4 mm lugs that hold on to wet road and loose gravel." },
  { name: "Open knit", text: "It lets the heat out and keeps the whole shoe at 185 g." },
];

// Scroll timing, shared by the text and the 3D shoe so they always move together
export const FIRST_PART = 2.2;
export const PART_LENGTH = 2.1;
export const AD_START = FIRST_PART + parts.length * PART_LENGTH;
export const STORY_LENGTH = AD_START + 2.4;
