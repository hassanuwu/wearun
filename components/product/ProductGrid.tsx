"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Fragment, useRef } from "react";
import type { Product } from "@/data/products";
import { gsap, useGSAP } from "@/lib/gsap";
import { GravelMoment, RainMoment } from "./Moments";
import { ProductCard } from "./ProductCard";

// The filter lives in the address (?type=running), so menu links, sharing and the back button all work
export function FilteredProducts({ products }: { products: Product[] }) {
  return <ProductGrid products={products} picked={useSearchParams().get("type")} />;
}

export function ProductGrid({ products, picked }: { products: Product[]; picked: string | null }) {
  const types = [...new Set(products.map((product) => product.type))];
  const current = types.find((type) => type.toLowerCase() === picked); // an unknown type shows everything
  const shown = products.filter((product) => !current || product.type === current);

  const hasMoments = !current || current === "Running"; // the photos show a running shoe
  const list = useRef<HTMLUListElement>(null);

  // Products below the screen rise in when you reach them. The ones you already see stay put, so nothing flickers
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".product", list.current);
        for (const card of cards.filter((card) => card.getBoundingClientRect().top > window.innerHeight)) {
          gsap.from(card, {
            opacity: 0,
            y: 24,
            duration: 0.9,
            delay: card.offsetLeft / window.innerWidth / 3, // left to right, like a small wave
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 92%", once: true },
          });
        }
      });
    },
    { dependencies: [current], revertOnUpdate: true },
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-8">
        <nav aria-label="Filter by type" className="-mx-3 flex flex-wrap text-sm">
          {[undefined, ...types].map((type) => (
            <Link
              key={type ?? "All"}
              href={type ? `?type=${type.toLowerCase()}` : "?"}
              scroll={false}
              aria-current={type === current ? "true" : undefined}
              className="p-3 text-black/60 decoration-1 underline-offset-8 hover:text-black aria-[current]:text-black aria-[current]:underline"
            >
              {type ?? "All"}
            </Link>
          ))}
        </nav>
        <p aria-live="polite" className="text-sm text-black/60">
          {shown.length} {shown.length === 1 ? "item" : "items"}
        </p>
      </div>
      <ul ref={list} className="mt-4 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
        {/* Both photos come after full rows: 4 and 12 fit the two and the four column grid */}
        {shown.map((product, index) => (
          <Fragment key={product.id}>
            {hasMoments && index === 4 && <RainMoment />}
            {hasMoments && index === 12 && <GravelMoment />}
            <ProductCard product={product} />
          </Fragment>
        ))}
      </ul>
    </>
  );
}
