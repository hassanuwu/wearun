import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyPanel } from "@/components/product/BuyPanel";
import { Gallery } from "@/components/product/Gallery";
import { ProductCard } from "@/components/product/ProductCard";
import { detailsFor, picturesFor } from "@/data/details";
import { apexRunner, isCutout, productById, productsFor, type Product } from "@/data/products";

// Keep the old page until the new one is here. Picking another color then swaps the pictures without a white flash
export const instant = false;

// One ready-made page per product. The slug is the product id: /product/drift-sky
export function generateStaticParams() {
  return productsFor().map(({ id }) => ({ slug: id }));
}

async function findProduct(params: Promise<{ slug: string }>) {
  const product = productById((await params).slug);
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await findProduct(params);
  return { title: `${product.name} in ${product.color} | Wearun`, description: detailsFor(product).text };
}

// Four other models, the same type first
function othersFor({ name, type }: Product) {
  const names = new Set([name]);
  const others = productsFor().filter((product) => !names.has(product.name) && names.add(product.name));
  return [...others.filter((other) => other.type === type), ...others.filter((other) => other.type !== type)].slice(0, 4);
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = await findProduct(params);
  const colors = productsFor().filter((other) => other.name === product.name);
  const glow = isCutout(product) ? apexRunner.find(({ color }) => color === product.color)?.glow : undefined;

  return (
    <main className="flex-1 bg-white px-4 pb-24 text-background md:px-8">
      <nav aria-label="Breadcrumb" className="flex gap-2 py-5 text-sm text-black/60">
        <Link href="/shop" className="hover:text-black">
          Shop
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/shop?type=${product.type.toLowerCase()}#products`} className="hover:text-black">
          {product.type}
        </Link>
      </nav>

      {/* The shorter side sticks, so pictures and buttons stay together while you scroll.
          The panel is often taller than the screen: then it waits until you reach its end (.buy-panel in globals.css) */}
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-[1fr_20rem] md:items-start lg:grid-cols-[1fr_23rem] xl:grid-cols-[1fr_27rem] xl:gap-x-14">
        <div className="min-w-0 md:sticky md:top-20">
          <Gallery pictures={picturesFor(product, glow)} />
        </div>
        <div className="buy-panel">
          <BuyPanel product={product} colors={colors} />
        </div>
      </div>

      <section aria-labelledby="others" className="mt-24">
        <h2 id="others" className="font-display text-4xl md:text-5xl">
          More to run in
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
          {othersFor(product).map((other) => (
            <ProductCard key={other.id} product={other} />
          ))}
        </ul>
      </section>
    </main>
  );
}
