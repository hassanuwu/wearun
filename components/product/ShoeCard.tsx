import Image from "next/image";
import type { Shoe } from "@/data/products";

// shortcut: the card is not a link yet, wrap it in one when the product pages exist
export function ShoeCard({ shoe }: { shoe: Shoe }) {
  const isCutout = shoe.image.startsWith("/images/apex"); // these have no background, so they need air around them

  return (
    <li id={shoe.id} className="group scroll-mt-24">
      <div className="relative aspect-square overflow-hidden bg-[#efefef]">
        <Image
          src={shoe.image}
          alt={`${shoe.name} in ${shoe.color}`}
          fill
          sizes="(min-width: 1024px) 33vw, 50vw"
          className={`object-contain transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none ${isCutout ? "p-[12%]" : ""}`}
        />
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-x-4">
        <h3 className="font-medium">{shoe.name}</h3>
        <p>${shoe.price}</p>
      </div>
      <p className="text-sm text-black/60">{shoe.color}</p>
    </li>
  );
}
