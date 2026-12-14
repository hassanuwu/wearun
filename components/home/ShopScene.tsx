"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

// The 3D code and the shoe are heavy, so they are downloaded separately, and only in the browser
const ShoeCanvas = dynamic(() => import("@/components/three/ShoeCanvas"), { ssr: false });

// The last screen of the hero: the 3D shoe in a dark, smoky studio. Hero.tsx fades it in while you scroll.
export function ShopScene() {
  const [loaded, setLoaded] = useState(false);
  const [live, setLive] = useState(false);

  useGSAP(() => {
    // With reduced motion this screen is the first thing you see, so there is no scroll to wait for
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoaded(true);
      setLive(true);
      return;
    }
    // Start downloading the shoe early in the scroll, so it is ready long before its screen
    ScrollTrigger.create({ trigger: ".hero", start: "15% bottom", once: true, onEnter: () => setLoaded(true) });
    // Animate it only while its screen is visible
    ScrollTrigger.create({
      trigger: ".hero",
      start: "84% bottom",
      end: "bottom top",
      onToggle: (self) => setLive(self.isActive),
    });
  });

  return (
    <div className="shop invisible absolute inset-0 overflow-hidden bg-background motion-reduce:visible noscript:visible">
      {/* The mask fades the top and bottom of the picture into the page. On phones it is zoomed in on the shoe */}
      <div className="absolute top-[12%] left-[-62vw] aspect-[1166/564] w-[185vw] mask-y-from-80% mask-y-to-100% md:top-1/2 md:right-0 md:left-auto md:w-[max(100vw,150vh)] md:-translate-y-1/2">
        <Image
          src="/images/studio.webp"
          alt=""
          fill
          sizes="(min-width: 768px) 100vw, 185vw"
          className="shop-studio object-cover"
        />
      </div>

      <div
        role="img"
        aria-label="White and grey Wearun Apex Runner shoe in 3D. Drag to spin it."
        className="shop-shoe absolute inset-x-0 top-[10%] h-[48%] md:inset-y-0 md:left-[34%] md:h-auto"
      >
        <div className="absolute bottom-[14%] left-[22%] h-[5%] w-[56%] rounded-[50%] bg-black/70 blur-2xl" />
        {loaded && <ShoeCanvas live={live} />}
      </div>

      <div className="absolute inset-x-4 bottom-10 md:inset-x-8 md:top-[38%] md:bottom-auto md:max-w-[36%]">
        <p className="shop-text text-xs uppercase">
          <span className="mr-3 inline-block rounded-md border border-white/20 bg-white/10 px-2.5 py-1.5">
            New arrival / SS26
          </span>
          <span className="text-white/60">Series 01</span>
        </p>
        <h2 className="shop-text mt-5 text-4xl leading-none font-bold tracking-tight uppercase md:text-[3.6vw] md:whitespace-nowrap">
          The Apex Runner
        </h2>
        <p className="shop-text mt-3 text-sm text-white/70 uppercase md:text-[1.1vw]">
          Engineered for uncompromising speed &amp; luxury.
        </p>
        <div className="shop-text mt-6 flex flex-wrap gap-3 text-sm font-medium uppercase">
          <a
            href="#collection"
            className="rounded-lg bg-white px-5 py-3 text-background transition-opacity hover:opacity-80"
          >
            Explore the collection
          </a>
          <a
            href="#story"
            className="rounded-lg border border-white/30 px-5 py-3 transition-colors hover:bg-white hover:text-background"
          >
            Discover innovation
          </a>
        </div>
      </div>

      <p className="shop-text absolute right-8 bottom-8 hidden text-xs text-white/60 uppercase md:block">
        Carbon plate / 185g / Responsive cushioning
      </p>
    </div>
  );
}
