"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { apexRunner, type Group } from "@/data/products";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { ColorDots } from "./ColorDots";

// The links under the title. They pick a filter of the product grid
const shortcuts = [
  { label: "Shop All", href: "?#products" },
  { label: "Shoes", href: "?type=shoes#products" },
  { label: "Accessories", href: "?type=accessories#products" },
  { label: "Sale", href: "?type=sale#products" },
];

// Every page opens with its own color
const firstColor = { men: "Cobalt", women: "Ember", all: "Pine" };

// The dark top of a store page: the shoe floats in front of the page name, in a light of its own color
export function StoreHero({ title, group }: { title: string; group?: Group }) {
  const scene = useRef<HTMLElement>(null);
  const [place, setPlace] = useState(() => apexRunner.findIndex(({ color }) => color === firstColor[group ?? "all"]));
  const shoe = apexRunner[place];
  const hasPlayed = useRef(false); // Next.js keeps this page when you leave, so the opening plays only once

  useGSAP(
    (_, contextSafe) => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // 1. The light comes up, the letters rise, the shoe lands
        const name = SplitText.create(".store-title", { type: "chars", mask: "chars" });
        const opening = gsap
          .timeline({ defaults: { ease: "power3.out" }, onComplete: () => void (hasPlayed.current = true) })
          .from(".aura-light", { opacity: 0, scale: 0.4, duration: 1.8 }, 0)
          .from(name.chars, { yPercent: 110, duration: 1.1, stagger: 0.06 }, 0.1)
          .from(".hero-shoe", { opacity: 0, y: -90, rotation: -14, duration: 1.4 }, 0.25)
          .from(".hero-info", { opacity: 0, duration: 1 }, 0.9);
        if (hasPlayed.current) opening.progress(1);

        // 2. Scrolling pulls the layers apart
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: scene.current, start: "top top", end: "bottom top", scrub: true } })
          .to(".title-layer", { yPercent: 35 }, 0)
          .to(".shoe-layer", { yPercent: -18, scale: 1.12 }, 0);
      });

      // 3. With a mouse, the shoe leans toward it and the light follows
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
        const turn = { duration: 1, ease: "power3.out" };
        const shoeX = gsap.quickTo(".mouse-shoe", "x", turn);
        const shoeY = gsap.quickTo(".mouse-shoe", "y", turn);
        const lightX = gsap.quickTo(".mouse-light", "x", { ...turn, duration: 1.8 });
        const lightY = gsap.quickTo(".mouse-light", "y", { ...turn, duration: 1.8 });
        const follow = contextSafe!((event: PointerEvent) => {
          const x = event.clientX / window.innerWidth - 0.5;
          const y = event.clientY / window.innerHeight - 0.5;
          shoeX(x * 40);
          shoeY(y * 30);
          lightX(x * 220);
          lightY(y * 140);
        });
        const area = scene.current!;
        area.addEventListener("pointermove", follow);
        return () => area.removeEventListener("pointermove", follow);
      });
    },
    { scope: scene },
  );

  return (
    <section
      ref={scene}
      aria-label={title}
      style={{ "--aura": shoe.glow } as CSSProperties}
      className="aura relative h-[calc(100svh-9rem)] max-h-[60rem] min-h-[32rem] overflow-hidden bg-background text-white"
    >
      <div className="mouse-light absolute inset-0" aria-hidden="true">
        <div className="aura-light absolute inset-0" />
      </div>

      <div className="title-layer absolute inset-x-0 top-[6%] text-center md:-top-[1%]">
        <h1 className="store-title font-display text-[25vw] leading-none whitespace-nowrap md:text-[min(23vw,50svh)]">{title}</h1>
      </div>

      <div className="shoe-layer absolute inset-x-0 top-[12%] bottom-[24%] md:top-[25%] md:bottom-[1%]" aria-hidden="true">
        <div className="mouse-shoe absolute inset-0">
          <div className="hero-shoe absolute inset-0">
            <div className="float absolute inset-0">
              {apexRunner.map(({ color }, index) => (
                <Image
                  key={color}
                  src={`/images/apex-${color.toLowerCase()}.webp`}
                  alt=""
                  fill
                  loading="eager"
                  fetchPriority={index === place ? "high" : "low"}
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className={`object-contain drop-shadow-[0_40px_40px_rgb(0_0_0/0.55)] transition duration-700 ease-out motion-reduce:transition-none ${
                    index === place ? "" : index < place ? "-translate-x-1/4 -rotate-12 opacity-0" : "translate-x-1/4 rotate-12 opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hero-info absolute inset-x-4 bottom-5 flex flex-col gap-3 md:inset-x-8 md:bottom-7 md:flex-row md:items-end md:justify-between">
        <nav aria-label={title} className="flex flex-wrap gap-x-6 font-medium">
          {shortcuts.map(({ label, href }) => (
            <Link key={label} href={href} className="py-2 decoration-2 underline-offset-8 hover:underline">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-between gap-6">
          <p aria-live="polite" className="text-sm">
            <Link href={`/product/apex-${shoe.color.toLowerCase()}`} className="underline underline-offset-4 hover:opacity-70">
              Apex Runner in {shoe.color}, ${shoe.price}
            </Link>
          </p>
          <div className="-mr-3 flex">
            <ColorDots picked={shoe.color} onPick={setPlace} />
          </div>
        </div>
      </div>
    </section>
  );
}
