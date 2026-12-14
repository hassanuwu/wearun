"use client";

import { FIRST_PART, PART_LENGTH, parts, STORY_LENGTH } from "@/data/technology";
import { glass } from "@/lib/glass";
import { gsap, useGSAP } from "@/lib/gsap";

// The text of the engineering story. The shoe itself moves in three/techStory.ts, on the same timing.
// pointers = draw the line from each card to its part. Without 3D there is nothing to point at
export function TechScene({ pointers }: { pointers: boolean }) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const story = gsap
        .timeline({ scrollTrigger: { trigger: ".tech", start: "top top", end: "bottom bottom", scrub: 1 } })
        .to(".shop-ui", { autoAlpha: 0, duration: 0.5 }, 0)
        .fromTo(".tech-title", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 1.2)
        .to(".tech-title", { autoAlpha: 0, y: -40, duration: 0.4 }, FIRST_PART - 0.1);

      gsap.utils.toArray<HTMLElement>(".tech-part").forEach((part, i) => {
        const start = FIRST_PART + i * PART_LENGTH;
        story
          .set(part, { autoAlpha: 1 }, start + 0.5)
          .fromTo(part.querySelector(".tech-dot"), { scale: 0 }, { scale: 1, duration: 0.2, ease: "back.out(3)" }, start + 0.5)
          .fromTo(part.querySelector(".tech-line"), { "--grow": 0 }, { "--grow": 1, duration: 0.3 }, start + 0.6)
          .fromTo(part.querySelector(".tech-card"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4 }, start + 0.75)
          .to(part, { autoAlpha: 0, duration: 0.25 }, start + PART_LENGTH - 0.15);
      });
      story.to({}, { duration: 0.01 }, STORY_LENGTH - 0.01); // same length as the shoe's timeline
    });
  });

  return (
    <div className="pointer-events-none absolute inset-0 motion-reduce:hidden noscript:hidden">
      <h2 className="tech-title invisible absolute inset-x-4 bottom-[9%] text-center text-4xl font-bold tracking-tight uppercase md:text-6xl">
        Built from the inside out
      </h2>
      {parts.map(({ name, fact, text, side }) => (
        <div key={name} className="tech-part invisible absolute inset-0">
          {pointers && (
            <>
              <span
                className={`tech-dot absolute top-[36%] left-1/2 -mt-2 -ml-2 size-4 rounded-full border-2 border-white bg-(--glow) md:top-1/2 ${side === "right" ? "md:left-[33%]" : "md:left-[66%]"}`}
              />
              <span
                className={`tech-line absolute top-[36%] left-1/2 mt-2 h-[26%] w-px origin-top scale-y-(--grow) bg-white/60 md:top-1/2 md:mt-0 md:h-px md:w-[23%] md:scale-y-100 md:scale-x-(--grow) ${side === "right" ? "md:left-[calc(33%+8px)] md:origin-left" : "md:right-[calc(34%+8px)] md:left-auto md:origin-right"}`}
              />
            </>
          )}
          <div
            className={`tech-card absolute inset-x-4 top-[62%] rounded-3xl p-6 md:inset-x-auto md:top-1/2 md:-mt-28 md:w-[min(34%,26rem)] md:p-8 ${side === "right" ? "md:left-[57%]" : "md:right-[57%]"} ${glass}`}
          >
            <p className="text-sm text-white/65">{fact}</p>
            <h3 className="mt-1 text-3xl font-bold tracking-tight uppercase md:text-5xl">{name}</h3>
            <p className="mt-3 leading-relaxed text-white/80">{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
