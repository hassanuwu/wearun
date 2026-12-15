"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

// The filter lives in the address (?type=running), so menu links, sharing and the back button all work
export function FilteredProducts({ products }: { products: Product[] }) {
  return <ProductGrid products={products} picked={useSearchParams().get("type")} />;
}

export function ProductGrid({ products, picked }: { products: Product[]; picked: string | null }) {
  const types = [...new Set(products.map((product) => product.type))];
  const current = types.find((type) => type.toLowerCase() === picked); // an unknown type shows everything
  const shown = products.filter((product) => !current || product.type === current);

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
      <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
        {shown.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </>
  );
}
