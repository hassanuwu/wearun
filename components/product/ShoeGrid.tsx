"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Shoe } from "@/data/products";
import { ShoeCard } from "./ShoeCard";

// The filter lives in the address (?type=running), so menu links, sharing and the back button all work
export function FilteredShoes({ shoes }: { shoes: Shoe[] }) {
  return <ShoeGrid shoes={shoes} picked={useSearchParams().get("type")} />;
}

export function ShoeGrid({ shoes, picked }: { shoes: Shoe[]; picked: string | null }) {
  const types = [...new Set(shoes.map((shoe) => shoe.type))];
  const current = types.find((type) => type.toLowerCase() === picked); // an unknown type shows everything
  const shown = shoes.filter((shoe) => !current || shoe.type === current);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-8">
        <nav aria-label="Filter by type" className="-mx-3 flex text-sm">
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
          {shown.length} {shown.length === 1 ? "shoe" : "shoes"}
        </p>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-3">
        {shown.map((shoe) => (
          <ShoeCard key={shoe.id} shoe={shoe} />
        ))}
      </ul>
    </>
  );
}
