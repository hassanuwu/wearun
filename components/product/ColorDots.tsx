import { apexRunner } from "@/data/products";

type ColorDotsProps = {
  picked: string;
  onPick: (place: number) => void;
};

// One round button per color of the Apex Runner
export function ColorDots({ picked, onPick }: ColorDotsProps) {
  return apexRunner.map(({ color, tint }, place) => (
    <button
      key={color}
      type="button"
      aria-label={color}
      aria-pressed={color === picked}
      onClick={() => onPick(place)}
      className="group grid size-11 cursor-pointer place-items-center rounded-full"
    >
      <span
        style={{ background: tint }}
        className="size-5 rounded-full ring-1 ring-white/25 outline-1 outline-offset-4 outline-transparent transition group-hover:scale-110 group-aria-pressed:outline-white"
      />
    </button>
  ));
}
