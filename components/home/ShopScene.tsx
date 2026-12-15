"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LiquidButton } from "@/components/home/LiquidButton";
import { ShoeAd } from "@/components/home/ShoeAd";
import { TechScene } from "@/components/home/TechScene";
import { ShoeBoundary } from "@/components/three/ShoeBoundary";
import { apexRunner } from "@/data/products";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { apex } from "@/lib/lettering";

// The 3D code and the shoe are heavy, so they are downloaded separately, and only in the browser
const ShoeCanvas = dynamic(() => import("@/components/three/ShoeCanvas"), { ssr: false });

const COUNT = apexRunner.length;

// The last screen of the hero: five colors of the 3D shoe in front of dark glass. Hero.tsx fades it in while you scroll.
export function ShopScene() {
  const [loaded, setLoaded] = useState(false);
  const [live, setLive] = useState(false);
  const [failed, setFailed] = useState(false); // no 3D on this device, or it crashed: show a picture instead
  const [step, setStep] = useState(0); // counts on past 5 and below 0, so the circle of shoes never has to rewind
  const shoe = apexRunner[gsap.utils.wrap(0, COUNT, step)];

  useGSAP(() => {
    // With reduced motion this screen is the first thing you see, so there is no scroll to wait for
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoaded(true);
      setLive(true);
      return;
    }
    // Start downloading the shoe early in the scroll, so it is ready long before its screen
    ScrollTrigger.create({ trigger: ".run", start: "15% bottom", once: true, onEnter: () => setLoaded(true) });
    // Animate it only while its screen is visible
    ScrollTrigger.create({
      trigger: ".run",
      start: "84% bottom",
      endTrigger: ".hero",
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
            <svg
              viewBox={`0 0 ${apex.width} ${apex.height}`}
              className="absolute inset-x-[8%] top-[11%] mx-auto max-h-[44%] fill-(--glow)/50"
            >
              <path d={apex.path} />
            </svg>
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
      <div className="shop-ui pointer-events-none absolute inset-0 *:pointer-events-auto">
        {/* The wave pattern the liquid buttons use to bend the background */}
        <svg className="absolute size-0" aria-hidden="true">
          <filter id="liquid">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="70" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>

        <div className="shop-text absolute top-[69%] left-4 md:top-[42%] md:left-[5%]">
          <LiquidButton label="Previous color" flip onClick={() => setStep(step - 1)} />
        </div>
        <div className="shop-text absolute top-[69%] right-4 md:top-[42%] md:right-[5%]">
          <LiquidButton label="Next color" onClick={() => setStep(step + 1)} />
        </div>

        <div
          className="shop-text absolute inset-x-4 bottom-6 flex items-center gap-2 rounded-3xl p-3 pl-4 border border-white/15 bg-white/8 shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_8px_32px_rgb(0_0_0/0.35)] backdrop-blur-xl md:bottom-8 md:mx-auto md:w-80 md:pl-5"
        >
          <div key={shoe.color} aria-live="polite" className="flex-1 whitespace-nowrap transition-opacity duration-700 starting:opacity-0">
            <h2 className="font-bold">Apex Runner</h2>
            <p className="text-sm text-white/65">
              {shoe.color} / ${shoe.price}
            </p>
          </div>
          <Link
            href={`/product/apex-${shoe.color.toLowerCase()}`}
            className="rounded-2xl bg-white px-4 py-3 text-sm font-medium whitespace-nowrap md:px-5 text-background transition-opacity hover:opacity-80"
          >
            Shop now
          </Link>
        </div>
      </div>

      <TechScene />
      <ShoeAd shoe={shoe} onPick={(place) => setStep(step + gsap.utils.wrap(-COUNT / 2, COUNT / 2, place - step))} />
    </div>
  );
}
