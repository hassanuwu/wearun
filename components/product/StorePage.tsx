import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { shoesFor, typesFor, type Group } from "@/data/products";
import { FilteredShoes, ShoeGrid } from "./ShoeGrid";

type StorePageProps = {
  title: string;
  group?: Group; // left out on the page that shows everything
};

// One store page: the title, a photo tile per type, then the shoes
export function StorePage({ title, group }: StorePageProps) {
  const shoes = shoesFor(group);

  return (
    <main className="flex-1 bg-white px-4 pt-24 pb-24 text-background md:px-8 md:pt-28">
      <h1 className="font-display text-5xl md:text-6xl">{title}</h1>

      <div className="mt-8 grid gap-3 md:auto-cols-fr md:grid-flow-col">
        {typesFor(group).map(({ type, photo, query }, index) => (
          <Link key={type} href={`${query}#shoes`} className="group relative h-52 overflow-hidden text-white md:h-[26rem]">
            <Image
              src={photo}
              alt=""
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-6 pt-20 font-display text-3xl md:text-4xl">
              {type}
            </span>
          </Link>
        ))}
      </div>

      <section id="shoes" aria-label="Shoes" className="scroll-mt-16 pt-10">
        {/* The filter is only known in the browser, so the ready-made page shows every shoe first */}
        <Suspense fallback={<ShoeGrid shoes={shoes} picked={null} />}>
          <FilteredShoes shoes={shoes} />
        </Suspense>
      </section>
    </main>
  );
}
