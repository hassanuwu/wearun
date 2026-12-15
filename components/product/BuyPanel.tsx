"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HeartIcon } from "@/components/ui/HeartIcon";
import { Price } from "@/components/ui/Price";
import { detailsFor, kindOf, sizesFor } from "@/data/details";
import { isCutout, type Product } from "@/data/products";
import { addToBag, openBag } from "@/lib/bag";
import { toggleFavorite, useFavorites } from "@/lib/favorites";
import { SizeGuide } from "./SizeGuide";

// Everything next to the pictures: name, price, colors, sizes, the two buttons and the details
export function BuyPanel({ product, colors }: { product: Product; colors: Product[] }) {
  const { id, name, color, price, was } = product;
  const { text, points, fit, sizes: ownSizes } = detailsFor(product);
  const sizes = sizesFor(product);
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0].label : "");
  const [isMissing, setIsMissing] = useState(false); // you pressed the button without a size
  const isFavorite = useFavorites().includes(id);

  function submit(event: React.SubmitEvent) {
    event.preventDefault();
    if (!size) return setIsMissing(true);
    addToBag(id, size);
    openBag();
  }

  return (
    <div>
      <p className="text-black/60">{kindOf(product)}</p>
      <h1 className="mt-1 font-display text-5xl leading-none">{name}</h1>
      <p className="mt-4 text-lg font-medium">
        <Price product={product} />
        {was && <span className="ml-2 text-base text-[#0b7a43]">{Math.round((1 - price / was) * 100)}% off</span>}
      </p>

      <p className="mt-8 font-medium">
        Color: <span className="font-normal">{color}</span>
      </p>
      <ul className="mt-3 flex flex-wrap gap-2 md:gap-3">
        {colors.map((other) => (
          <li key={other.id}>
            <Link
              href={`/product/${other.id}`}
              replace // the back button goes to the shop, not through every color you looked at
              scroll={false}
              aria-label={other.color}
              aria-current={other.id === id ? "true" : undefined}
              className="relative block size-15 md:size-16 bg-[#efefef] outline-1 outline-offset-3 outline-transparent transition-[outline-color] hover:outline-black/30 focus-visible:outline-black aria-[current]:outline-black"
            >
              <Image src={other.image} alt="" fill sizes="8rem" className={isCutout(other) ? "object-contain p-1" : "object-cover"} />
            </Link>
          </li>
        ))}
      </ul>

      <form onSubmit={submit} className="mt-8">
        <fieldset aria-describedby="size-missing">
          <legend className="sr-only">Select size</legend>
          <div className="flex items-center justify-between">
            <p aria-hidden="true" className="font-medium">
              Select size
            </p>
            {!ownSizes && <SizeGuide fit={fit} />}
          </div>
          <div className={`mt-3 grid gap-2 ${sizes.length > 2 ? "grid-cols-3" : "grid-cols-2"}`}>
            {sizes.map(({ label, gone }) => (
              <label key={label} className="relative">
                <input
                  type="radio"
                  name="size"
                  value={label}
                  disabled={gone}
                  checked={size === label}
                  onChange={() => {
                    setSize(label);
                    setIsMissing(false);
                  }}
                  className="peer sr-only"
                />
                <span
                  className={`block cursor-pointer rounded-md border py-3 text-center text-sm whitespace-nowrap transition-colors peer-checked:border-background peer-checked:bg-background peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-background peer-focus-visible:ring-offset-2 peer-enabled:hover:border-background peer-disabled:cursor-not-allowed peer-disabled:bg-black/5 peer-disabled:text-black/40 peer-disabled:line-through ${
                    isMissing ? "border-[#c22a16]" : "border-black/20"
                  }`}
                >
                  {label}
                  {gone && <span className="sr-only">, sold out</span>}
                </span>
              </label>
            ))}
          </div>
          <p id="size-missing" role="alert" className="mt-2 min-h-5 text-sm text-[#c22a16]">
            {isMissing && "Pick your size first."}
          </p>
        </fieldset>

        <button
          type="submit"
          className="mt-3 w-full cursor-pointer rounded-full bg-background py-4.5 font-medium text-white transition-opacity hover:opacity-80"
        >
          Add to bag
        </button>
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(id)}
          className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-black/20 py-4 font-medium transition-colors hover:border-background"
        >
          Favorite <HeartIcon full={isFavorite} />
        </button>
      </form>

      <p className="mt-8 leading-relaxed">{text}</p>

      <div className="mt-8 border-b border-black/15">
        <Fold title="Details" open>
          <ul className="list-disc space-y-1 pl-5">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
            <li>Color shown: {color}</li>
          </ul>
        </Fold>
        <Fold title="Fit">
          <p>{fit}</p>
        </Fold>
        <Fold title="Delivery and returns">
          <p>
            Free delivery and 30 days to send it back, once the store opens. Orders are not possible yet,{" "}
            <Link href="/info/shipping" className="underline underline-offset-4 hover:text-black">
              read more
            </Link>
            .
          </p>
        </Fold>
      </div>
    </div>
  );
}

function Fold({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-t border-black/15">
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <svg
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current stroke-[1.5] transition-transform group-open:rotate-180"
          aria-hidden="true"
        >
          <path d="m5 9 7 7 7-7" />
        </svg>
      </summary>
      <div className="pb-6 leading-relaxed text-black/70">{children}</div>
    </details>
  );
}
