import type { Product } from "@/data/products";

// The price, with the old one crossed out when it is on sale
export function Price({ product }: { product: Product }) {
  return (
    <>
      ${product.price}{" "}
      {product.was && (
        <s className="text-black/60">
          <span className="sr-only">instead of </span>${product.was}
        </s>
      )}
    </>
  );
}
