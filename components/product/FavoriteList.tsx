"use client";

import Link from "next/link";
import { productById } from "@/data/products";
import { useFavorites } from "@/lib/favorites";
import { ProductCard } from "./ProductCard";

// Only the browser knows your favorites, so this list is filled in there
export function FavoriteList() {
  const products = useFavorites().flatMap((id) => productById(id) ?? []);

  if (products.length === 0) {
    return (
      <>
        <p className="mt-4 text-black/60">Nothing here yet. Press the heart on a product to keep it.</p>
        <Link
          href="/shop"
          className="mt-8 inline-block rounded-full bg-background px-8 py-4 font-medium text-white transition-opacity hover:opacity-80"
        >
          Go to the shop
        </Link>
      </>
    );
  }

  return (
    <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}
