// The parts explained while you scroll past the shop screen. side = where the text card sits on a wide screen
export const parts = [
  {
    name: "Springy foam",
    fact: "38 mm under the heel",
    text: "A tall, light foam heel soaks up every landing, then springs back and pushes you into the next step.",
    side: "right",
  },
  {
    name: "Carbon plate",
    fact: "Runs the full length",
    text: "A thin, stiff sheet of carbon hides inside the foam. It bends as you land and snaps straight as you push off.",
    side: "left",
  },
  {
    name: "Rubber grip",
    fact: "4 mm lugs",
    text: "Deep rubber lugs bite into wet roads and loose gravel, so no push is wasted.",
    side: "right",
  },
  {
    name: "Open knit",
    fact: "185 g for the whole shoe",
    text: "Small holes over the toes let the heat out. The knit is strong but thin, so the shoe stays light.",
    side: "left",
  },
] as const;

// Scroll timing, shared by the text and the 3D shoe so they always move together
export const FIRST_PART = 2.6;
export const PART_LENGTH = 2;
export const STORY_LENGTH = FIRST_PART + parts.length * PART_LENGTH + 1.2;
