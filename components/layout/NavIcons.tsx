"use client";

import Link from "next/link";
import { BagDrawer } from "@/components/bag/BagDrawer";
import { Guide } from "@/components/guide/Guide";
import { HeartIcon } from "@/components/ui/HeartIcon";
import { openBag, useBag } from "@/lib/bag";
import { useFavorites } from "@/lib/favorites";

// Ask, the heart and the bag in the navbar, with how many things are in the bag
export function NavIcons() {
  const { count } = useBag();
  const favorites = useFavorites().length;

  return (
    <>
      <Guide />
      {/* Small phones have no room for the heart, there Favorites is in the menu */}
      <Link href="/favorites" aria-label={`Favorites, ${favorites}`} className="p-2.5 max-[26rem]:hidden">
        <HeartIcon full={favorites > 0} />
      </Link>
      <button
        type="button"
        aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
        onClick={openBag}
        className="relative cursor-pointer p-2.5 xl:-mr-2.5"
      >
        <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
          <path d="M3.75 8h16.5v9.5a3 3 0 0 1-3 3H6.75a3 3 0 0 1-3-3V8Z" />
          <path d="M8 8V6.25a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 2.5 2.5V8" />
        </svg>
        {count > 0 && (
          // The key makes every new number pop in
          <span key={count} className="absolute inset-x-0 top-[1.2rem] text-center text-[0.65rem] leading-4 font-bold transition duration-300 starting:scale-200">
            {count}
          </span>
        )}
      </button>
      <BagDrawer />
    </>
  );
}
