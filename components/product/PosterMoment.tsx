"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// tilt = how crooked the poster lies on the pile, in degrees.
// Each one also has a small name-blur.webp, which fills the screen behind it
const posters = [
  { name: "night", tilt: -2, alt: "Wearun Apex-1 poster: the black shoe on asphalt, with a runner in motion blur" },
  { name: "ink", tilt: 2.5, alt: "Wearun poster: the shoe drawn in black ink on cream paper" },
  { name: "rain", tilt: -1.5, alt: "Wearun Apex-1 poster: the black shoe, dark red panels and a runner in the rain" },
  { name: "collage", tilt: 2, alt: "Wearun poster: a torn paper collage of runners and the black shoe in red and black" },
];

// The posters slide onto a pile while the screen stands still. On wide screens they spread into a row at the end.
// Without motion they are a plain grid
export function PosterMoment() {
  const scene = useRef<HTMLLIElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(
        { motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" },
        ({ conditions }) => {
          if (!conditions?.motion) return;
          const sheets = gsap.utils.toArray<HTMLElement>(".poster");
          const backs = gsap.utils.toArray<HTMLElement>(".poster-back");

          const timeline = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: { trigger: scene.current, start: "top 64px", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
          });

          gsap.set(sheets[0], { rotation: posters[0].tilt });
          sheets.slice(1).forEach((sheet, index) => {
            const start = index * 1.5 + 0.4;
            timeline
              .fromTo(sheet, { y: () => window.innerHeight, rotation: 14 }, { y: 0, rotation: posters[index + 1].tilt, duration: 1 }, start)
              .from(backs[index + 1], { opacity: 0, duration: 0.8, ease: "none" }, start);
          });

          if (conditions.wide) {
            timeline.to(
              sheets,
              {
                x: (index) => (index - (sheets.length - 1) / 2) * window.innerWidth * 0.235,
                scale: (_, sheet: HTMLElement) => Math.min(1, (window.innerWidth * 0.22) / sheet.offsetWidth),
                rotation: 0,
                duration: 1.4,
                ease: "power2.inOut",
              },
              "+=0.5",
            );
          }
          timeline.to({}, { duration: 0.6 }); // a short rest with everything on screen
        },
      );
    },
    { scope: scene },
  );

  return (
    // Taller than the screen: the extra height is the scroll distance for the whole pile
    <li ref={scene} className="col-span-full -mx-4 bg-background text-white motion-safe:h-[420vh] md:-mx-8">
      <div className="relative overflow-hidden motion-safe:sticky motion-safe:top-16 motion-safe:h-[calc(100dvh-4rem)]">
        <div aria-hidden="true" className="absolute inset-0">
          {posters.map(({ name }) => (
            <Image key={name} src={`/images/posters/${name}-blur.webp`} alt="" fill sizes="100vw" className="poster-back object-cover" />
          ))}
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 pb-16 motion-safe:contents lg:grid-cols-4">
          {posters.map(({ name, alt }) => (
            <div
              key={name}
              className="poster relative aspect-3/4 shadow-2xl motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0 motion-safe:bottom-14 motion-safe:m-auto motion-safe:h-[min(76dvh,112vw)]"
            >
              <Image src={`/images/posters/${name}.webp`} alt={alt} fill sizes="(min-width: 1024px) 60vh, 85vw" className="object-cover" />
            </div>
          ))}
        </div>

        <Link href="/product/apex-blackout" className="absolute inset-x-0 bottom-6 mx-auto w-fit text-sm underline underline-offset-4">
          Apex Runner in Blackout, $169
        </Link>
      </div>
    </li>
  );
}
