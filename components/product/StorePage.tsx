import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { productsFor, typesFor, type Group } from "@/data/products";
import { FilteredProducts, ProductGrid } from "./ProductGrid";
import { SaleStrip } from "./SaleStrip";
import { StoreHero } from "./StoreHero";

type StorePageProps = {
  title: string;
  group?: Group; // left out on the page that shows everything
};

// One store page: the glowing top, the sale line, a photo tile per type, then the products
export function StorePage({ title, group }: StorePageProps) {
  const products = productsFor(group);

  return (
    <main className="flex-1 bg-white text-background">
      <StoreHero title={title} group={group} />
      <SaleStrip />

      <div className="px-4 pt-3 pb-24 md:px-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          {typesFor(group).map(({ type, photo, query }, index) => (
            <Link key={type} href={`${query}#products`} className="group relative h-44 overflow-hidden text-white first:col-span-2 md:h-64 lg:h-[26rem] lg:first:col-span-1">
              <Image
                src={photo}
                alt=""
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-4 pt-20 font-display text-2xl md:p-5 md:text-3xl">
                {type}
              </span>
            </Link>
          ))}
        </div>

        <section id="products" aria-labelledby="products-title" className="scroll-mt-16 pt-10">
          <h2 id="products-title" className="sr-only">
            Products
          </h2>
          {/* The filter is only known in the browser, so the ready-made page shows every product first */}
          <Suspense fallback={<ProductGrid products={products} picked={null} />}>
            <FilteredProducts products={products} />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
