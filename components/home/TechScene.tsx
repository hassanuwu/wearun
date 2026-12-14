"use client";

import { FIRST_PART, PART_LENGTH, parts, STORY_LENGTH } from "@/data/technology";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

// The text of the engineering story. The shoe and the giant words move in three/techStory.ts, on the same timing.
// bigWords = the 3D scene draws each name behind the shoe. Without 3D the name is written above the text instead
export function TechScene({ bigWords }: { bigWords: boolean }) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const story = gsap
        .timeline({ scrollTrigger: { trigger: ".tech", start: "top top", end: "bottom bottom", scrub: 1 } })
        .to(".shop-ui", { autoAlpha: 0, duration: 0.5 }, 0);

      gsap.utils.toArray<HTMLElement>(".tech-part").forEach((part, i) => {
        const start = FIRST_PART + i * PART_LENGTH;
        const { words } = SplitText.create(part.querySelector("p")!, { type: "words" });
        story
          .set(part, { autoAlpha: 1 }, start + 0.45)
          // The sentence lights up word by word as you scroll
          .fromTo(words, { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: { amount: 0.6 } }, start + 0.45)
          .to(part, { autoAlpha: 0, duration: 0.2 }, start + PART_LENGTH - 0.25);
      });
      story.to({}, { duration: 0.01 }, STORY_LENGTH - 0.01); // same length as the shoe's timeline
    });
  });

  return (
    <div className="pointer-events-none absolute inset-0 motion-reduce:hidden noscript:hidden">
      {parts.map(({ name, text, side }) => (
        <div
          key={name}
          className={`tech-part invisible absolute inset-x-4 bottom-[9%] md:bottom-12 md:w-[min(38%,30rem)] ${side === "right" ? "md:right-8 md:left-auto" : "md:right-auto md:left-8"}`}
        >
          <h2 className={bigWords ? "sr-only" : "mb-3 text-5xl font-bold tracking-tight uppercase md:text-7xl"}>{name}</h2>
          <p className="text-2xl leading-snug font-medium tracking-tight text-balance md:text-3xl">{text}</p>
        </div>
      ))}
    </div>
  );
}
