import { FIRST_PART, PART_LENGTH, STORY_LENGTH } from "@/data/technology";
import { gsap } from "@/lib/gsap";

// Where the middle shoe is and how it is turned. Scrolling changes these numbers, and the shoe follows them each frame.
// x, y = where on the screen (0 = center). partX, partY, partZ = the spot on the shoe that is held there
export const startShot = {
  alone: 0, // 1 = the other shoes are gone
  word: 0, // which giant word is behind the shoe: 0 = APEX, then one for each part
  wordShow: 1, // 1 = in place, 0 = its slices have slid out
  zoom: 1,
  x: 0,
  y: 0.02,
  turn: 0,
  tilt: 0,
  roll: 0.5,
  partX: 0,
  partY: 0,
  partZ: 0,
  xray: 0, // 1 = see-through, with the carbon plate glowing inside
};
export type Shot = typeof startShot;

// One camera shot per part, in the same order as data/technology.ts
const shots: Partial<Shot>[] = [
  { zoom: 1.6, x: 0.02, y: -0.24, turn: 0.3, tilt: 0.05, roll: 0, partX: 0.2, partY: -0.25, partZ: -0.6 },
  { zoom: 1.45, x: 0.1, y: -0.14, turn: -0.15, tilt: 0.5, roll: 0.12, partX: 0, partY: -0.1, partZ: 0 },
  { zoom: 1.4, x: -0.09, y: -0.17, turn: 0.2, tilt: -1.05, roll: 0.25, partX: 0, partY: -0.2, partZ: 0.05 },
  { zoom: 1.8, x: 0.1, y: -0.2, turn: -0.1, tilt: 0.35, roll: 0.1, partX: 0.2, partY: -0.05, partZ: 0.45 },
];

export function playTechStory(shot: Shot) {
  const story = gsap
    .timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: { trigger: ".tech", start: "top top", end: "bottom bottom", scrub: 1 },
    })
    // The shoe lifts, the others leave, then it drops into the center and settles
    .to(shot, { alone: 1, duration: 1 }, 0)
    .to(shot, { wordShow: 0, duration: 0.9, ease: "power2.in" }, 0)
    .to(shot, { y: 0.3, roll: 0.2, zoom: 0.9, duration: 1, ease: "power2.out" }, 0)
    .to(shot, { y: 0.04, zoom: 1.15, duration: 1.1, ease: "bounce.out" }, 1)
    .to(shot, { roll: 0, turn: -0.2, duration: 0.8 }, 1);

  shots.forEach((pose, i) => {
    const start = FIRST_PART + i * PART_LENGTH;
    story
      .to(shot, { ...pose, duration: 0.8 }, start)
      .set(shot, { word: i + 1 }, start)
      .to(shot, { wordShow: 1, duration: 0.7, ease: "power3.out" }, start + 0.05)
      .to(shot, { wordShow: 0, duration: 0.4, ease: "power2.in" }, start + PART_LENGTH - 0.4);
  });

  const plate = FIRST_PART + PART_LENGTH;
  story
    .to(shot, { xray: 1, duration: 0.6 }, plate + 0.4)
    .to(shot, { xray: 0, duration: 0.5 }, plate + PART_LENGTH - 0.1)
    // Pull back to the whole shoe
    .to(shot, { zoom: 1.1, x: 0, turn: 0, tilt: 0, roll: 0.15, partX: 0, partY: 0, partZ: 0, duration: 1.2 }, STORY_LENGTH - 1.2);
}
