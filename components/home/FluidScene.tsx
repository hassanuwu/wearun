"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import { RollText } from "@/components/ui/RollText";
import { ShoeBoundary } from "@/components/three/ShoeBoundary";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const FluidCanvas = dynamic(() => import("@/components/three/FluidCanvas"), { ssr: false });

const doors = [
  { label: "Men", href: "/men" },
  { label: "Women", href: "/women" },
  { label: "Shop all", href: "/shop" },
];

// The end of the homepage: photos that bend like cloth while you scroll, then white liquid covers them and the shop opens.
// Without animations, JavaScript or 3D only the white screen with the links is left
export function FluidScene() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [live, setLive] = useState(false);
  const [failed, setFailed] = useState(false);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        if (failed) return;
        // Download the photos two screens before you get there
        ScrollTrigger.create({ trigger: section.current, start: "top 300%", once: true, onEnter: () => setLoaded(true) });
        ScrollTrigger.create({ trigger: section.current, start: "top bottom", end: "bottom top", onToggle: (self) => setLive(self.isActive) });

        const follow = (self: ScrollTrigger) => {
          progress.current = self.progress;
        };
        gsap
          .timeline({ scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.6, onUpdate: follow, onRefresh: follow } })
          .fromTo(".door", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.05, stagger: 0.012 }, 0.86)
          .to({}, { duration: 0.01 }, 0.99); // exactly 1 long, so the times above are parts of the scroll
      });
    },
    { scope: section, dependencies: [failed], revertOnUpdate: true },
  );

  return (
    <section
      ref={section}
      className={`relative bg-[linear-gradient(#0a0b0d,var(--color-background)_60vh)] ${failed ? "" : "h-[560vh] motion-reduce:h-auto noscript:h-auto"}`}
    >
      <div className={`relative h-dvh overflow-hidden ${failed ? "bg-white" : "sticky top-0 motion-reduce:bg-white noscript:bg-white"}`}>
        {loaded && !failed && (
          <div aria-hidden="true" className="absolute inset-0">
            <ShoeBoundary onFail={() => setFailed(true)}>
              <FluidCanvas live={live} progress={progress} onFail={() => setFailed(true)} />
            </ShoeBoundary>
          </div>
        )}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-10 px-4 text-center text-background">
          <h2 className="door font-display text-6xl leading-none text-balance md:text-[9vw]">The next step is yours</h2>
          <ul className="door flex flex-wrap justify-center gap-x-10 text-lg">
            {doors.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="group block py-3">
                  <RollText>{label}</RollText>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
