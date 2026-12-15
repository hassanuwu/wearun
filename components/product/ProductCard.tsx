import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { isCutout, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className="product">
      <Link href={`/product/${product.id}`} className="group block">
        <div className="relative aspect-square overflow-hidden bg-[#efefef]">
          <Image
            src={product.image}
            alt={`${product.name} in ${product.color}`}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={`object-contain transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none ${isCutout(product) ? "p-[12%]" : ""}`}
          />
        </div>
        <div className="mt-3 flex flex-wrap justify-between gap-x-4">
          <h3 className="font-medium">{product.name}</h3>
          <p>
            <Price product={product} />
          </p>
        </div>
        <p className="text-sm text-black/60">{product.color}</p>
      </Link>
    </li>
  );
}
