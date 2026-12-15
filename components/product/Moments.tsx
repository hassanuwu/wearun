"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

// The big photos between the products. Both show the Apex Runner in Blackout.

// The wide photo starts as a card between the rows and grows until it fills the screen
export function RainMoment() {
  const scene = useRef<HTMLLIElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const title = SplitText.create(".rain-title", { type: "words,chars" });

        gsap
          .timeline({ scrollTrigger: { trigger: scene.current, start: "top 85%", end: "bottom bottom", scrub: 0.6 } })
          .fromTo(".rain-frame", { clipPath: "inset(14% 24% 14% 24%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 5, ease: "power1.inOut" }, 0)
          .from(".rain-photo", { scale: 1.35, duration: 8, ease: "power1.out" }, 0)
          .from(title.chars, { opacity: 0, duration: 0.4, stagger: { amount: 1.2, from: "random" } }, 4.6)
          .from(".rain-text", { opacity: 0, y: 20, duration: 1 }, 5.8)
          .to({}, { duration: 1 }); // a short rest with everything on screen
      });
    },
    { scope: scene },
  );

  return (
    // Taller than the screen: the extra height is the scroll distance in which the photo grows
    <li ref={scene} className="col-span-full -mx-4 h-[200vh] motion-reduce:h-auto md:-mx-8">
      <div className="rain-frame sticky top-16 h-[calc(100dvh-4rem)] overflow-hidden bg-background text-white">
        <Image
          src="/images/campaign/rain.webp"
          alt="A runner in black Apex Runner shoes on a wet street by the river at night"
          fill
          sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          className="rain-photo object-cover object-[39%_50%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/40 md:bg-linear-to-tl md:from-black/70 md:via-transparent md:to-transparent" />
        <div className="absolute inset-x-4 top-10 md:top-auto md:right-8 md:bottom-10 md:left-auto md:w-[38vw] md:text-right">
          <h2 className="rain-title font-display text-5xl leading-none text-balance md:text-[5.5vw]">Rain is part of the run</h2>
          <Link href="/product/apex-blackout" className="rain-text mt-4 inline-block text-sm underline underline-offset-4">
            Apex Runner in Blackout, $169
          </Link>
        </div>
      </div>
    </li>
  );
}

// The tall photo takes the room of four products and moves a little slower than the page
export function GravelMoment() {
  const tile = useRef<HTMLLIElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".gravel-photo",
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: tile.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: tile },
  );

  return (
    <li ref={tile} className="relative col-span-2 aspect-3/4 overflow-hidden bg-background text-white lg:row-span-2 lg:aspect-auto">
      {/* Taller than the tile, so no edge shows while it moves */}
      <div className="gravel-photo absolute inset-x-0 -inset-y-[10%]">
        <Image
          src="/images/campaign/gravel.webp"
          alt="Close view of a black Apex Runner pushing off a gravel road, with dust behind it"
          fill
          sizes="(min-width: 1024px) 65vw, 110vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-x-0 top-0 bg-linear-to-b from-black/75 to-transparent p-5 pb-32 md:p-8 md:pb-40">
        <h2 className="max-w-[12ch] font-display text-4xl leading-none md:text-6xl">Leave the road behind</h2>
        <Link href="/product/apex-blackout" className="mt-3 inline-block text-sm underline underline-offset-4">
          Apex Runner, made for road and gravel
        </Link>
      </div>
    </li>
  );
}
