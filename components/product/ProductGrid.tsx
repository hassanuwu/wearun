"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Fragment, useRef } from "react";
import type { Product } from "@/data/products";
import { gsap, useGSAP } from "@/lib/gsap";
import { GravelMoment, RainMoment } from "./Moments";
import { PosterMoment } from "./PosterMoment";
import { ProductCard } from "./ProductCard";

// The filter and the search live in the address (?type=running, ?q=black), so menu links, sharing and the back button all work
export function FilteredProducts({ products }: { products: Product[] }) {
  const params = useSearchParams();
  return <ProductGrid products={products} picked={params.get("type")} search={params.get("q") ?? ""} />;
}

function fits(product: Product, filter: string) {
  if (filter === "Shoes") return product.type !== "Accessories";
  if (filter === "Sale") return product.was !== undefined;
  return product.type === filter;
}

type ProductGridProps = { products: Product[]; picked: string | null; search?: string };

export function ProductGrid({ products, picked, search = "" }: ProductGridProps) {
  const filters = ["Shoes", ...new Set(products.map((product) => product.type)), "Sale"];
  const current = filters.find((filter) => filter.toLowerCase() === picked); // an unknown filter shows everything
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = products.filter((product) => {
    const text = `${product.name} ${product.color} ${product.type} ${fits(product, "Shoes") ? "shoes" : ""}`.toLowerCase();
    return (!current || fits(product, current)) && words.every((word) => text.includes(word));
  });

  const hasMoments = words.length === 0 && (!current || current === "Running"); // the photos show a running shoe
  const list = useRef<HTMLUListElement>(null);
  const seen = useRef(new WeakSet<HTMLElement>()); // cards that are on screen already, so coming back does not hide them again

  // Products below the screen rise in when you reach them. The ones you already see stay put, so nothing flickers
  useGSAP(
    (_, contextSafe) => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".product", list.current).filter((card) => !seen.current.has(card));
        const waiting = cards.filter((card) => card.getBoundingClientRect().top > window.innerHeight);
        for (const card of cards) if (!waiting.includes(card)) seen.current.add(card);
        if (waiting.length === 0) return;
        gsap.set(waiting, { opacity: 0, y: 24 });

        const rise = contextSafe!((card: HTMLElement) => {
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: card.offsetLeft / window.innerWidth / 3, // left to right, like a small wave
            ease: "power3.out",
            onComplete: () => void seen.current.add(card),
          });
        });
        // One watcher for all cards. A ScrollTrigger per card blocked phones for a third of a second
        const watcher = new IntersectionObserver(
          (entries) => {
            for (const { isIntersecting, target } of entries) {
              if (!isIntersecting) continue;
              watcher.unobserve(target);
              rise(target as HTMLElement);
            }
          },
          { rootMargin: "0px 0px -8% 0px" },
        );
        for (const card of waiting) watcher.observe(card);
        return () => watcher.disconnect();
      });
    },
    { dependencies: [current, search], revertOnUpdate: true },
  );

  return (
    <>
      {words.length > 0 && <h2 className="mb-4 text-2xl font-medium wrap-anywhere">Results for “{search}”</h2>}
      <div className="flex flex-wrap items-center justify-between gap-x-8">
        <nav aria-label="Filter by type" className="-mx-3 flex flex-wrap text-sm">
          {[undefined, ...filters].map((type) => (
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
        {/* These come after full rows: 4, 12 and 20 fit the two and the four column grid */}
        {shown.map((product, index) => (
          <Fragment key={product.id}>
            {hasMoments && index === 4 && <RainMoment />}
            {hasMoments && index === 12 && <GravelMoment />}
            {hasMoments && index === 20 && <PosterMoment />}
            <ProductCard product={product} />
          </Fragment>
        ))}
      </ul>
      {shown.length === 0 && <p>Nothing found. Try a color or a name, like “black” or “Drift”.</p>}
    </>
  );
}
