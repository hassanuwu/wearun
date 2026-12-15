import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { productsFor, typesFor, type Group } from "@/data/products";
import { FilteredProducts, ProductGrid } from "./ProductGrid";

type StorePageProps = {
  title: string;
  group?: Group; // left out on the page that shows everything
};

// The links next to the title. They pick a filter of the product grid
const shortcuts = [
  { label: "Shop All", href: "?#products" },
  { label: "Shoes", href: "?type=shoes#products" },
  { label: "Accessories", href: "?type=accessories#products" },
  { label: "Sale", href: "?type=sale#products" },
];

// One store page: the sale line, the title, a photo tile per type, then the products
export function StorePage({ title, group }: StorePageProps) {
  const products = productsFor(group);

  return (
    <main className="flex-1 bg-white px-4 pb-24 text-background md:px-8">
      <p className="-mx-4 border-b border-black/10 bg-[#f5f5f5] px-4 py-5 text-center text-xs font-medium md:-mx-8">
        <Link href="/shop?type=sale#products" className="underline underline-offset-2">
          After Dark Sale: 25% Off Select Styles
        </Link>
      </p>

      {/* Three columns on big screens, so the links sit in the middle of the page */}
      <div className="grid gap-x-8 gap-y-3 pt-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <h1 className="text-2xl font-medium">{title}</h1>
        <nav aria-label={title} className="flex flex-wrap gap-x-6 font-medium lg:gap-x-8">
          {shortcuts.map(({ label, href }) => (
            <Link key={label} href={href} className="py-2 hover:opacity-60">
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5">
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

      <section id="products" aria-label="Products" className="scroll-mt-16 pt-10">
        {/* The filter is only known in the browser, so the ready-made page shows every product first */}
        <Suspense fallback={<ProductGrid products={products} picked={null} />}>
          <FilteredProducts products={products} />
        </Suspense>
      </section>
    </main>
  );
}
