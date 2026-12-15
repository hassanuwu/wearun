import Link from "next/link";
import { typesFor } from "@/data/products";
import { links } from "./links";

export function Footer() {
  const columns = [
    { title: "Shop", items: links },
    { title: "Types", items: typesFor().map(({ type, query }) => ({ label: type, href: `/shop${query}#products` })) },
  ];

  return (
    <footer className="relative flex flex-wrap justify-between gap-x-24 gap-y-12 bg-background px-4 pt-16 pb-10 md:px-8">
      <p className="max-w-80 font-display text-3xl text-balance">Every run starts with one step.</p>
      <div className="flex gap-20 text-sm">
        {columns.map(({ title, items }) => (
          <nav key={title} aria-label={`Footer, ${title.toLowerCase()}`}>
            <p>{title}</p>
            <ul className="mt-2 text-white/60">
              {items.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="block py-1.5 transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="w-full text-sm text-white/60">Wearun is a made-up brand, built as a portfolio project. Nothing here is for sale.</p>
    </footer>
  );
}
