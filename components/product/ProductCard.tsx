import Image from "next/image";
import type { Product } from "@/data/products";

// shortcut: the card is not a link yet, wrap it in one when the product pages exist
export function ProductCard({ product }: { product: Product }) {
  const isCutout = product.image.startsWith("/images/apex"); // these have no background, so they need air around them

  return (
    <li id={product.id} className="product group scroll-mt-24">
      <div className="relative aspect-square overflow-hidden bg-[#efefef]">
        <Image
          src={product.image}
          alt={`${product.name} in ${product.color}`}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className={`object-contain transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none ${isCutout ? "p-[12%]" : ""}`}
        />
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-x-4">
        <h3 className="font-medium">{product.name}</h3>
        <p>
          ${product.price}{" "}
          {product.was && (
            <s className="text-black/60">
              <span className="sr-only">instead of </span>${product.was}
            </s>
          )}
        </p>
      </div>
      <p className="text-sm text-black/60">{product.color}</p>
    </li>
  );
}
