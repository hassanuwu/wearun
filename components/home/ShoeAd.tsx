import Link from "next/link";
import { apexRunner } from "@/data/products";

const details = [
  ["Weight", "185 g"],
  ["Heel", "38 mm"],
  ["Made for", "Road and gravel"],
  ["Sizes", "US 6 to 13"],
];

type ShoeAdProps = {
  shoe: (typeof apexRunner)[number];
  onPick: (place: number) => void; // the shoe circle turns to this color the short way round
};

// The end of the engineering story: the whole shoe with its price, colors and details. TechScene.tsx fades it in
export function ShoeAd({ shoe, onPick }: ShoeAdProps) {
  return (
    <div className="shoe-ad pointer-events-none invisible absolute inset-x-4 bottom-[7%] flex flex-col gap-6 motion-reduce:hidden md:inset-x-8 md:bottom-10 md:flex-row md:items-end md:justify-between noscript:hidden">
      <div className="md:w-60 lg:w-72">
        <h2 className="font-display text-4xl leading-tight text-balance lg:text-5xl">The lightest way to go far</h2>
        <dl className="mt-6 hidden grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-sm md:grid">
          {details.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-white/60">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="md:w-60 lg:w-72">
        <div className="flex items-end justify-between">
          <p className="font-display text-5xl leading-none md:text-6xl">${shoe.price}</p>
          <p aria-live="polite" className="text-sm">
            {shoe.color}
          </p>
        </div>
        <div className="pointer-events-auto -mx-2 mt-4 flex justify-between">
          {apexRunner.map(({ color, tint }, place) => (
            <button
              key={color}
              type="button"
              aria-label={color}
              aria-pressed={color === shoe.color}
              onClick={() => onPick(place)}
              className="group grid size-11 cursor-pointer place-items-center rounded-full"
            >
              <span
                style={{ background: tint }}
                className="size-5 rounded-full ring-1 ring-white/25 outline-1 outline-offset-4 outline-transparent transition group-hover:scale-110 group-aria-pressed:outline-white"
              />
            </button>
          ))}
        </div>
        <Link
          href="/shop?type=running#products"
          className="pointer-events-auto mt-4 block rounded-full bg-white py-4 text-center text-sm font-medium text-background transition-opacity hover:opacity-80"
        >
          Shop the Apex Runner
        </Link>
        <p className="mt-3 text-center text-sm text-white/60">Free delivery, 30 day returns</p>
      </div>
    </div>
  );
}
