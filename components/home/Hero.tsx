"use client";

import Image from "next/image";
import { useRef } from "react";
import { ShopScene } from "@/components/home/ShopScene";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

// Free photos from Unsplash, stored in public/images/run. Listed from farthest to nearest so near ones cover far ones.
// depth = how far ahead of the camera a photo waits. push = how far it moves aside to let you through:
// minus = left, plus = right, 0 = center, where it lifts up and fades above you
const photos = [
  // CENTER, you reach the light: runner in a tunnel, by @iprefermike
  { photo: "tunnel", depth: 2800, push: "0vw", place: "left-[21%] top-[26%] aspect-3/4 w-[58vw] md:left-[39%] md:top-[18%] md:w-[22vw]" },
  // Blue jacket sprint, by @under_afiq
  { photo: "blue-jacket", depth: 2570, push: "6vw", place: "left-[62%] top-[14%] aspect-3/2 w-[50vw] md:left-[66%] md:top-[8%] md:w-[27vw]" },
  // Red shirt by the river, by @garybpt
  { photo: "river", depth: 2340, push: "-6vw", place: "left-[-15%] top-[56%] aspect-3/2 w-[51vw] md:left-[4%] md:top-[52%] md:w-[29vw]" },
  // Race legs, by @pierreantoinef
  { photo: "race-legs", depth: 2110, push: "6vw", place: "left-[64%] top-[50%] aspect-3/4 w-[36vw] md:left-[67%] md:top-[42%] md:w-[18vw]" },
  // CENTER, you keep climbing: sunset silhouette, by @ventiviews
  { photo: "sunset", depth: 1880, push: "0vw", place: "left-[12%] top-[34%] aspect-3/2 w-[76vw] md:left-[33%] md:top-[24%] md:w-[34vw]" },
  // Leap at night, by @ventiviews
  { photo: "night-leap", depth: 1650, push: "-6vw", place: "left-[-14%] top-[12%] aspect-3/2 w-[50vw] md:left-[6%] md:top-[6%] md:w-[27vw]" },
  // Black and white racer, by @jor9en
  { photo: "racer", depth: 1420, push: "6vw", place: "left-[63%] top-[12%] aspect-3/4 w-[38vw] md:left-[65%] md:top-[5%] md:w-[19vw]" },
  // Wet road at dusk, by @we_are_rising
  { photo: "wet-road", depth: 1190, push: "-6vw", place: "left-[-15%] top-[56%] aspect-3/2 w-[51vw] md:left-[4%] md:top-[52%] md:w-[29vw]" },
  // CENTER, you start alone: runner in headlights, by @shhaayyoonn
  { photo: "headlights", depth: 960, push: "0vw", place: "left-[21%] top-[26%] aspect-3/4 w-[58vw] md:left-[39%] md:top-[18%] md:w-[22vw]" },
  // Night sprint, by @ventiviews
  { photo: "night-sprint", depth: 730, push: "6vw", place: "left-[64%] top-[50%] aspect-3/4 w-[36vw] md:left-[67%] md:top-[42%] md:w-[18vw]" },
  // Three runners in blue, by @fitmasu
  { photo: "three-runners", depth: 500, push: "-6vw", place: "left-[-14%] top-[12%] aspect-3/2 w-[50vw] md:left-[6%] md:top-[6%] md:w-[27vw]" },
  // Light trails, by @ventiviews
  { photo: "light-trails", depth: 0, push: "-55vw", place: "left-[5%] top-0 h-[50%] w-[90vw] md:left-[28%] md:h-[62%] md:w-[42vw] *:object-top" },
  // Runner tying laces, by @travelling_mo
  { photo: "laces", depth: 0, push: "-24vw", place: "left-[4%] top-[38%] aspect-3/2 w-[58vw] md:left-[16%] md:top-[34%] md:w-[28vw]" },
  // Shoe mid-stride, by @jbl12761
  { photo: "mid-stride", depth: 0, push: "32vw", place: "left-[30%] top-[12%] aspect-4/5 w-[46vw] md:left-[39%] md:top-[6%] md:w-[19vw]" },
  // City blur, by @northwoodn
  { photo: "city-blur", depth: 0, push: "10vw", place: "left-[62%] top-[26%] aspect-3/4 w-[34vw] md:left-[60%] md:top-[12%] md:w-[15vw]" },
  // Mountain road, by @sagefriedman
  { photo: "mountain-road", depth: 0, push: "-32vw", place: "left-[24%] top-[64%] aspect-square w-[44vw] md:left-[36%] md:top-[60%] md:w-[18vw]" },
];

// Lone runner on a track, by @nikita_pishchugin. --p is how far it has shrunk: 0 = full screen, 1 = in its spot.
// Full screen is 110%, so no edge shows when the mouse shifts the photos
const opening = {
  photo: "track",
  depth: 0,
  push: "18vw",
  place:
    "opening [--p:0] motion-reduce:[--p:1] noscript:[--p:1] [--x:46%] [--y:52%] [--w:60vw] md:[--x:51%] md:[--y:46%] md:[--w:33vw] left-[calc(-5%+(var(--x)+5%)*var(--p))] top-[calc(-5%+(var(--y)+5%)*var(--p))] w-[calc(110%-(110%-var(--w))*var(--p))] h-[calc(110%-(110%-var(--w)*9/16)*var(--p))]",
};

const frames = [...photos, opening];

const WALK_START = 5.8;
const WALK_SPEED = 330; // depth covered per second of the timeline
const GONE = 500; // fully faded here, before it reaches the camera at 800 (the perspective)
const TURN = 40; // degrees each photo turns toward you, like a curved panorama

export function Hero() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const opening = SplitText.create(".opening-text", { type: "words,chars" });
        const title = SplitText.create(".hero-title", { type: "words,chars" });
        const scatter = { amount: 0.8, from: "random" } as const;

        // The scroll bar is the play button: this timeline moves only while you scroll
        const timeline = gsap
          .timeline({
            scrollTrigger: {
              trigger: ".run",
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
            },
          })
          // 1. Fly through the logo
          .to(opening.chars, { opacity: 0, duration: 0.2, stagger: scatter }, 0)
          .to(".logo", { scale: 20, svgOrigin: "485 214", duration: 4, ease: "power2.in" }, 0)
          .set(".logo", { autoAlpha: 0 })
          .from(".frames", { scale: 1.3, duration: 4, ease: "power1.out" }, 0)
          // 2. The full-screen runner shrinks into its spot among the others
          .to(".opening", { "--p": 1, duration: 2, ease: "power2.inOut" }, 3.6)
          // 4. Title up, as the last photos pass
          .from(title.chars, { opacity: 0, duration: 0.3, stagger: scatter }, 15.2)
          // The road behind it all: fades in, rolls toward you, then dims for the title
          .to(".road", { opacity: 0.6, duration: 2 }, 4.2)
          .to(".road", { scale: 1.6, duration: 13.4, ease: "none" }, 3.6)
          .to(".road", { opacity: 0.3, duration: 1 }, 15.2)
          // 5. The road fades to dark, then the shoes and the glass appear
          .to(".shop", { autoAlpha: 1, duration: 1 }, 17)
          .from(".shop-shoe", { autoAlpha: 0, duration: 1, ease: "sine.inOut" }, 17.9)
          .from(".shop-text", { autoAlpha: 0, y: 30, duration: 0.6, stagger: 0.15 }, 18.6)
          .to({}, { duration: 0.4 }); // a short rest, so the screen is finished before it scrolls away

        // 3. Walk forward: every photo comes closer at the same speed and dissolves just before it passes
        gsap.utils.toArray<HTMLElement>(".frame").forEach((frame, i) => {
          const { depth, push } = frames[i];
          const duration = (depth + GONE) / WALK_SPEED;
          const side = Math.sign(parseFloat(push));
          const rotationY = -side * TURN;

          timeline
            .fromTo(
              frame,
              { z: -depth, rotationY: depth ? rotationY : 0 },
              { z: GONE, x: push, rotationY, duration, ease: "none" },
              WALK_START,
            )
            .to(frame, { autoAlpha: 0, duration: 0.8, ease: "sine.inOut" }, WALK_START + duration - 0.8);
          if (side === 0) {
            timeline.to(frame, { y: "-32vh", rotationX: -25, duration: 2, ease: "power2.in" }, WALK_START + duration - 2);
          }
          if (depth > 0) {
            const appears = WALK_START + ((depth - 500) * 0.45) / WALK_SPEED;
            timeline.to(frame, { opacity: 1, duration: 1.4, ease: "sine.inOut" }, appears);
          }
        });
      });

      // With a mouse, the photos shift slightly against the pointer
      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
        const moveX = gsap.quickTo(".frames", "x", { duration: 1.2, ease: "power3.out" });
        const moveY = gsap.quickTo(".frames", "y", { duration: 1.2, ease: "power3.out" });
        const onMove = (event: PointerEvent) => {
          moveX((event.clientX / window.innerWidth - 0.5) * -60);
          moveY((event.clientY / window.innerHeight - 0.5) * -60);
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} className="hero relative h-[1710vh] motion-reduce:h-dvh noscript:h-dvh">
      {/* Two invisible rulers that split the scroll: first the night run, then the engineering story.
          They share one screen height, because the run ends when its bottom reaches the bottom of the screen */}
      <div aria-hidden="true" className="run absolute inset-x-0 top-0 h-[940vh] motion-reduce:hidden noscript:hidden" />
      <div aria-hidden="true" className="tech absolute inset-x-0 bottom-0 h-[870vh] motion-reduce:hidden noscript:hidden" />
      <div className="sticky top-0 h-dvh overflow-hidden bg-background">
        {/* Forest road, by @thanospal */}
        <div aria-hidden="true" className="road absolute inset-0 origin-[50%_48%] opacity-0">
          <Image
            src="/images/run/forest-road.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className="frames absolute inset-0 perspective-[800px] motion-reduce:opacity-35">
          {frames.map(({ photo, depth, push, place }) => (
            <div key={photo} className={`frame absolute overflow-hidden will-change-transform ${depth ? "opacity-0" : ""} ${place}`}>
              <Image
                src={`/images/run/${photo}.webp`}
                alt=""
                fill
                loading={depth ? "lazy" : "eager"}
                fetchPriority={photo === opening.photo ? "high" : "auto"} // it fills the first screen, so it goes first
                sizes={photo === opening.photo || push === "0vw" ? "100vw" : "(min-width: 768px) 35vw, 60vw"}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Soft shadow so the menu stays readable over the photos */}
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/80 via-black/40 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center px-4 text-center motion-reduce:sr-only noscript:sr-only">
          <h1 className="hero-title text-6xl leading-[0.9] font-bold tracking-tighter uppercase md:text-[11vw]">
            Run after dark
          </h1>
        </div>

        <ShopScene />

        {/* A white wall with the logo cut out of it. Scrolling scales it until you pass through */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 motion-reduce:hidden noscript:hidden"
        >
          <svg
            viewBox="0 0 1000 550"
            className="h-full w-full fill-white"
          >
            {/* Scale the drawing, never the svg: a 20x svg is too big for the graphics card */}
            <g className="origin-center scale-92 md:scale-62">
              <path
                className="logo"
                fillRule="evenodd"
                d="M-9000-9000H9000V9000H-9000Z
                   M18 172H235C262 175 278 198 278 225V265L146 430V275C143 220 90 185 18 172Z
                   M570 37H667L578 155V270L447 432V322L352 442C322 480 280 512 230 512H85C130 495 178 460 208 424L450 112C482 72 520 40 570 37Z
                   M880 37H975L665 440C632 482 590 512 540 512H395C442 495 485 460 518 420L758 112C790 72 830 38 880 37Z"
              />
            </g>
          </svg>
          <div className="absolute inset-x-4 bottom-8 flex items-end justify-between font-bold text-background uppercase md:inset-x-8">
            <p className="opening-text">
              Every run starts <br /> with one step.
            </p>
            <p className="opening-text text-sm">Scroll</p>
          </div>
        </div>
      </div>
    </section>
  );
}
