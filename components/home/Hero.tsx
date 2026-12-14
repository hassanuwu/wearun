"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

// Free photos from Unsplash. drift = how far each one travels while you scroll (% of its own size)
const frames = [
  // Light trails, by @ventiviews
  { photo: "1743630738188-fa5e200d4ab8", drift: -10, place: "left-[5%] top-0 h-[50%] w-[90vw] md:left-[28%] md:h-[62%] md:w-[42vw] *:object-top" },
  // Runner tying laces, by @travelling_mo
  { photo: "1679769177248-727f4d1047a5", drift: -60, place: "left-[4%] top-[38%] aspect-3/2 w-[58vw] md:left-[16%] md:top-[34%] md:w-[28vw]" },
  // Shoe mid-stride, by @jbl12761
  { photo: "1639843093167-ed40b985c01e", drift: -35, place: "left-[30%] top-[12%] aspect-4/5 w-[46vw] md:left-[39%] md:top-[6%] md:w-[19vw]" },
  // City blur, by @northwoodn
  { photo: "1653463961295-1318f1997f11", drift: -110, place: "left-[62%] top-[26%] aspect-3/4 w-[34vw] md:left-[60%] md:top-[12%] md:w-[15vw]" },
  // Mountain road, by @sagefriedman
  { photo: "1522040942177-269680274214", drift: -80, place: "left-[24%] top-[64%] aspect-square w-[44vw] md:left-[36%] md:top-[60%] md:w-[18vw]" },
  // Lone runner on a track, by @nikita_pishchugin
  { photo: "1776935889501-68e5607fa42a", drift: -50, place: "left-[46%] top-[52%] aspect-video w-[60vw] md:left-[51%] md:top-[46%] md:w-[33vw]" },
];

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
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
            },
          })
          // 1. Step through the shoe print
          .to(opening.chars, { opacity: 0, duration: 0.2, stagger: scatter }, 0)
          .to(".print", { scale: 11, duration: 4, ease: "power2.in" }, 0)
          .set(".print", { autoAlpha: 0 })
          // 2. The film frames drift past at different speeds
          .from(".frames", { scale: 1.3, duration: 4, ease: "power1.out" }, 0)
          .to(".frame", { yPercent: (i) => frames[i].drift, duration: 6, ease: "none" }, 3)
          // 3. Lights down, title up
          .to(".frames", { opacity: 0.35, duration: 1.5 }, 5)
          .from(title.chars, { opacity: 0, duration: 0.3, stagger: scatter }, 5.5)
          .from(".hero-fade", { autoAlpha: 0, y: 30, duration: 1 }, 6.5);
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
    <section ref={section} className="relative h-[400vh] motion-reduce:h-dvh noscript:h-dvh">
      <div className="sticky top-0 h-dvh overflow-hidden bg-black">
        <div aria-hidden="true" className="frames absolute inset-0 motion-reduce:opacity-35">
          {frames.map(({ photo, place }) => (
            <div key={photo} className={`frame absolute overflow-hidden ${place}`}>
              <Image
                src={`https://images.unsplash.com/photo-${photo}?w=1600&q=80`}
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 768px) 35vw, 60vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-4 text-center">
          <h1 className="hero-title text-6xl leading-[0.9] font-bold tracking-tighter uppercase md:text-[11vw]">
            Run after dark
          </h1>
          <p className="hero-fade max-w-md text-lg">
            Sneakers made for the hours when the city goes quiet.
          </p>
          <div className="hero-fade">
            <a
              href="#collection"
              className="block rounded-full bg-foreground px-8 py-4 font-medium text-background transition-opacity hover:opacity-80"
            >
              Shop the collection
            </a>
          </div>
        </div>

        {/* A light wall with a shoe print cut out of it. Scrolling scales it until you pass through */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 motion-reduce:hidden noscript:hidden"
        >
          <svg
            viewBox="25 -8 50 116"
            className="print h-full w-full origin-[48%_31%] overflow-visible fill-foreground will-change-transform"
          >
            <path
              fillRule="evenodd"
              transform="rotate(8 49 28)"
              d="M-300-150H400V250H-300Z
                 M38 6C52-2 68 8 69 28C70 42 62 48 61 58C60 65 44 66 40 58C36 48 30 42 29 28C28 18 31 10 38 6Z
                 M42 71C46 68 57 68 60 72C64 78 64 90 58 95C53 99 45 98 41 94C36 88 37 76 42 71Z"
            />
            {/* Tread lines. None may cross y=28, the point we zoom into */}
            <path
              transform="rotate(8 49 28)"
              className="fill-none stroke-foreground stroke-[1.8]"
              d="M20 17Q49 5 78 17M20 41Q49 30 78 41M20 49Q49 38 78 49M20 57Q49 46 78 57M30 82Q50 73 72 82M30 90Q50 81 72 90"
            />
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
