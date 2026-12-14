"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { ShoeBoundary } from "@/components/three/ShoeBoundary";
import { apexRunner } from "@/data/products";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// The 3D code and the shoe are heavy, so they are downloaded separately, and only in the browser
const ShoeCanvas = dynamic(() => import("@/components/three/ShoeCanvas"), { ssr: false });

// Dark glass: see-through white, a blur of whatever is behind it, and a bright top edge
const glass =
  "border border-white/15 bg-white/8 shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_8px_32px_rgb(0_0_0/0.35)] backdrop-blur-xl";
const arrow = "size-11 rounded-full border border-white/20 transition-colors hover:bg-white/15";

// The last screen of the hero: five colors of the 3D shoe in front of dark glass. Hero.tsx fades it in while you scroll.
export function ShopScene() {
  const [loaded, setLoaded] = useState(false);
  const [live, setLive] = useState(false);
  const [failed, setFailed] = useState(false); // no 3D on this device, or it crashed: show a picture instead
  const [step, setStep] = useState(0); // counts on past 5 and below 0, so the circle of shoes never has to rewind
  const shoe = apexRunner[gsap.utils.wrap(0, apexRunner.length, step)];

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
    <div
      style={{ "--glow": shoe.glow } as React.CSSProperties}
      className="shop invisible absolute inset-0 overflow-hidden bg-background motion-reduce:visible noscript:visible"
    >
      <div
        role="img"
        aria-label={`Wearun Apex Runner in ${shoe.color}, in 3D. Drag to spin it.`}
        className="shop-shoe absolute inset-0 cursor-grab active:cursor-grabbing"
      >
        {failed ? (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_srgb,var(--glow)_35%,transparent),transparent_60%)]">
            <Image
              src={`/images/apex-${shoe.color.toLowerCase()}.webp`}
              alt=""
              fill
              sizes="100vw"
              className="object-contain px-4 py-[18vh]"
            />
          </div>
        ) : (
          loaded && (
            <ShoeBoundary onFail={() => setFailed(true)}>
              <ShoeCanvas live={live} step={step} onFail={() => setFailed(true)} />
            </ShoeBoundary>
          )
        )}
      </div>

      {/* Clicks pass through the empty parts of this layer to the shoe, so it can be dragged */}
      <div className="pointer-events-none absolute inset-0 *:pointer-events-auto">
        <div className="absolute top-[12%] left-4 md:top-[17%] md:left-8">
          <p className={`shop-text inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs ${glass}`}>
            <span className="size-2 rounded-full bg-(--glow) transition-colors duration-700" />
            New collection 2026
          </p>
          <h2 className="shop-text mt-4 text-5xl leading-[0.95] font-bold tracking-tight uppercase md:text-[4.6vw]">
            Chase <br />
            <span className="text-(--glow) transition-colors duration-700">every</span> <br />
            mile
          </h2>
        </div>

        <p
          className={`shop-text absolute top-[59%] left-[61%] hidden rounded-full px-4 py-2 text-sm md:block ${glass}`}
        >
          Carbon plate / 185g
        </p>

        <div
          className={`shop-text absolute inset-x-4 bottom-6 flex items-center gap-2 rounded-3xl p-3 pl-4 md:inset-x-auto md:bottom-8 md:left-1/2 md:w-[27rem] md:-translate-x-1/2 md:gap-4 md:pl-5 ${glass}`}
        >
          <div key={shoe.color} aria-live="polite" className="flex-1 whitespace-nowrap transition-opacity duration-700 starting:opacity-0">
            <p className="font-bold">Apex Runner</p>
            <p className="text-sm text-white/65">
              {shoe.color} / ${shoe.price}
            </p>
          </div>
          <button type="button" aria-label="Previous color" onClick={() => setStep(step - 1)} className={arrow}>
            ←
          </button>
          <button type="button" aria-label="Next color" onClick={() => setStep(step + 1)} className={arrow}>
            →
          </button>
          <a
            href="#collection"
            className="rounded-2xl bg-white px-4 py-3 text-sm font-medium whitespace-nowrap md:px-5 text-background transition-opacity hover:opacity-80"
          >
            Shop now
          </a>
        </div>
      </div>
    </div>
  );
}
