"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { CrossIcon } from "@/components/ui/CloseButton";
import { links, serviceLinks } from "./links";
import { SearchField } from "./SearchField";

// The photo behind the menu for every link in links.ts
const photos: Record<string, string> = {
  Shop: "/images/campaign/rain.webp",
  Men: "/images/run/river.webp",
  Women: "/images/run/sunset.webp",
  Running: "/images/run/wet-road.webp",
  Glow: "/images/run/glow.webp",
  Everyday: "/images/run/city-blur.webp",
  Training: "/images/run/track.webp",
  Accessories: "/images/run/mountain-road.webp",
  Sale: "/images/run/three-runners.webp",
};

// The button with two lines, and the full screen menu it opens. With a mouse, the photo behind follows the name you point at
export function FullMenu() {
  const menu = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState("Shop");
  const close = () => menu.current?.hidePopover();

  return (
    <>
      <button type="button" aria-label="Open menu" popoverTarget="full-menu" className="cursor-pointer p-3 xl:hidden">
        <svg viewBox="0 0 24 24" className="size-5 stroke-current stroke-[1.5]" aria-hidden="true">
          <path d="M3 8h18M3 16h18" />
        </svg>
      </button>

      <div
        ref={menu}
        id="full-menu"
        popover="auto"
        className="full-menu fixed inset-0 h-dvh w-full flex-col overflow-y-auto overscroll-contain bg-background text-foreground open:flex xl:hidden"
      >
        <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden">
          {links.map(({ label }) => (
            <Image
              key={label}
              src={photos[label]}
              alt=""
              fill
              sizes="100vw"
              // A phone has no mouse, so it only downloads the first one
              className={`object-cover transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none ${
                label === picked ? "" : "scale-105 opacity-0 pointer-coarse:hidden"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-background/55 md:bg-transparent md:bg-linear-to-r md:from-background/85 md:via-background/25 md:to-transparent" />
          <div className="absolute inset-0 bg-linear-to-b from-background/50 via-transparent to-background/60" />
        </div>

        <div className="flex h-16 shrink-0 items-center justify-between px-4 md:px-8">
          <SearchField className="h-10 w-56" onSearch={close} />
          <button type="button" aria-label="Close menu" popoverTarget="full-menu" popoverTargetAction="hide" className="cursor-pointer p-3">
            <CrossIcon className="size-5" />
          </button>
        </div>

        <nav aria-label="All pages" className="flex flex-1 flex-col items-start justify-center px-4 py-4 md:px-8">
          {links.map(({ label, href }, index) => (
            <Link
              key={label}
              href={href}
              onClick={close}
              onMouseEnter={() => setPicked(label)}
              onFocus={() => setPicked(label)}
              className={`overflow-hidden pr-8 font-display text-[min(7.4svh,15vw)] leading-[1.15] transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${
                label === picked ? "pointer-fine:translate-x-4" : "pointer-fine:opacity-45"
              }`}
            >
              {/* The names rise one after the other when the menu opens */}
              <span
                style={{ transitionDelay: `${index * 35}ms` }}
                className="block transition-[translate] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none starting:translate-y-full"
              >
                {label === "Shop" ? "Shop all" : label}
              </span>
            </Link>
          ))}
        </nav>

        <nav aria-label="Service" className="flex shrink-0 flex-wrap gap-x-6 px-4 pb-5 text-sm font-medium md:px-8">
          {[{ label: "Favorites", href: "/favorites" }, ...serviceLinks].map(({ label, href }) => (
            <Link key={label} href={href} onClick={close} className="py-2 text-white/70 transition-colors hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
