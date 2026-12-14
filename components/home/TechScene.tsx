"use client";

import { FIRST_PART, PART_LENGTH, parts, STORY_LENGTH } from "@/data/technology";
import { gsap, useGSAP } from "@/lib/gsap";

// The text of the engineering story. The shoe itself moves in three/techStory.ts, on the same timing
export function TechScene() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const story = gsap
        .timeline({ scrollTrigger: { trigger: ".tech", start: "top top", end: "bottom bottom", scrub: 1 } })
        .to(".shop-ui", { autoAlpha: 0, duration: 0.5 }, 0);

      gsap.utils.toArray<HTMLElement>(".tech-part").forEach((part, i) => {
        const start = FIRST_PART + i * PART_LENGTH;
        story
          .fromTo(part, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4 }, start + 0.5)
          .to(part, { autoAlpha: 0, duration: 0.25 }, start + PART_LENGTH - 0.25);
      });
      story.to({}, { duration: 0.01 }, STORY_LENGTH - 0.01); // same length as the shoe's timeline
    });
  });

  return (
    <div className="pointer-events-none absolute inset-0 motion-reduce:hidden noscript:hidden">
      {parts.map(({ name, text }) => (
        <div
          key={name}
          className="tech-part invisible absolute inset-x-4 bottom-[9%] gap-8 md:inset-x-8 md:bottom-10 md:flex md:items-end md:justify-between"
        >
          <h2 className="text-4xl font-normal tracking-tight md:text-6xl">{name}</h2>
          <p className="mt-3 max-w-[19rem] leading-relaxed text-pretty text-white/70">{text}</p>
        </div>
      ))}
    </div>
  );
}
