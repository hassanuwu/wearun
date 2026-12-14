"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

const introLines = ["Your legs say stop.", "You say"];

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline();
        timeline.current = tl;

        // Scene 1: each line rises letter by letter, holds, then leaves
        gsap.utils.toArray<HTMLElement>(".intro-line").forEach((line) => {
          const { chars } = SplitText.create(line, { type: "words,chars", mask: "words" });
          tl.set(line, { autoAlpha: 1 })
            .from(chars, { yPercent: 110, duration: 0.8, stagger: 0.02, ease: "power4.out" })
            .to(chars, { yPercent: -110, duration: 0.4, stagger: 0.01, ease: "power3.in" }, "+=0.25");
        });

        // Scene 2: the black screen splits open while the camera pulls back
        const headline = SplitText.create(".hero-title", { type: "words", mask: "words" });
        tl.addLabel("open")
          .set(".intro-skip", { autoAlpha: 0 })
          .to(".shutter-top", { yPercent: -100, duration: 1.4, ease: "expo.inOut" }, "open")
          .to(".shutter-bottom", { yPercent: 100, duration: 1.4, ease: "expo.inOut" }, "open")
          .from(".hero-word", { scale: 1.6, duration: 2.2, ease: "expo.out" }, "open+=0.5")
          .from(headline.words, { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "expo.out" }, "open+=0.9")
          .from(".hero-fade", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out" }, "open+=1.4")
          .set(".intro", { display: "none" }, "open+=1.4");
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-end overflow-hidden px-4 pb-8 md:px-8"
    >
      {/* Covers the page from the first paint, so the hero never flashes before the intro */}
      <div className="intro fixed inset-0 z-50 motion-reduce:hidden noscript:hidden">
        <div className="shutter-top absolute inset-x-0 top-0 h-1/2 bg-black" />
        <div className="shutter-bottom absolute inset-x-0 bottom-0 h-1/2 bg-black" />
        {introLines.map((line) => (
          <p
            key={line}
            aria-hidden="true"
            className="intro-line invisible absolute inset-0 flex items-center justify-center px-4 text-center font-display text-5xl uppercase md:text-8xl"
          >
            <span>{line}</span>
          </p>
        ))}
        <button
          type="button"
          onClick={() => timeline.current?.progress(1)}
          className="intro-skip absolute right-4 bottom-8 p-3 text-sm text-foreground/70 hover:text-foreground md:right-8"
        >
          Skip intro
        </button>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(closest-side,#3a2c1e,transparent)]"
      />
      <p
        aria-hidden="true"
        className="hero-word absolute inset-x-0 top-0 bg-linear-to-b from-[#d8c3a5] to-transparent to-90% bg-clip-text text-center font-display text-[min(32vw,60vh)] leading-[1.2] text-transparent uppercase"
      >
        Wearun
      </p>

      <h1 className="hero-title relative font-display text-7xl uppercase md:text-9xl">
        One more <br /> mile.
      </h1>

      <div className="relative mt-6 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <p className="hero-fade max-w-md text-lg text-foreground/70">
          Nobody starts out fast. Lace up, step outside, and find out what you&apos;ve got.
        </p>
        <div className="hero-fade">
          <a
            href="#collection"
            className="block rounded-full bg-foreground px-8 py-4 font-medium text-background transition-opacity hover:opacity-80"
          >
            Find your pair
          </a>
        </div>
      </div>
    </section>
  );
}
