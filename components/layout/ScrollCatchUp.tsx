"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

// When you come back to a page, its scroll animations start over and would race from the top to where you were.
// This puts them there at once. It has to come after the page in the layout, so the animations exist already
export function ScrollCatchUp() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    // One frame later the browser has put the scroll position back, but nothing is drawn yet
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      for (const trigger of ScrollTrigger.getAll()) {
        if (typeof trigger.vars.scrub === "number") trigger.getTween().progress(1); // scrub: true has no delay to skip
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
