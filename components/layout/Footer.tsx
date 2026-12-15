import Link from "next/link";
import { infoSections } from "@/data/info";
import { typesFor } from "@/data/products";
import { logoPath } from "@/lib/logo";
import { groupLinks, saleLink, serviceLinks, typeLinks } from "./links";

type Column = { title: string; items: { label: string; href: string }[] };

const shopColumns: Column[] = [
  {
    title: "Featured",
    items: ["Apex Runner", "Glow High", "Court Low", "Retro 74"].map((name) => ({
      label: name,
      href: `/shop?q=${encodeURIComponent(name)}#products`,
    })),
  },
  { title: "Shop", items: [{ label: "Shop all", href: "/shop" }, ...typeLinks, saleLink] },
  ...groupLinks.map(({ label, href, group }) => ({
    title: label,
    items: [
      { label: `All ${label.toLowerCase()}'s`, href },
      ...typesFor(group).map(({ type, query }) => ({ label: type, href: `${href}${query}#products` })),
    ],
  })),
];

const infoColumns: Column[] = infoSections.map(({ title, pages }) => ({
  title,
  items: pages.map((page) => ({ label: page.title, href: `/info/${page.slug}` })),
}));

export function Footer() {
  return (
    <footer className="relative bg-background px-4 pt-16 pb-10 md:px-8">
      <Link href="/" aria-label="Wearun home" className="mx-auto block w-fit">
        <svg viewBox="18 37 957 475" className="h-8 w-auto fill-current" aria-hidden="true">
          <path d={logoPath} />
        </svg>
      </Link>
      <ul className="mt-8 flex flex-wrap justify-center gap-x-7 text-sm font-medium">
        {serviceLinks.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} className="block py-1.5 transition-opacity hover:opacity-60">
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <Columns columns={shopColumns} className="mx-auto mt-16 max-w-4xl text-sm" titleClassName="text-xl" />
      <Columns columns={infoColumns} className="mt-16 border-t border-white/15 pt-12 text-xs" titleClassName="font-medium" />

      <p className="mt-16 text-xs text-white/60">Wearun is a made-up brand, built as a portfolio project. Nothing here is for sale.</p>
    </footer>
  );
}

type ColumnsProps = { columns: Column[]; className: string; titleClassName: string };

function Columns({ columns, className, titleClassName }: ColumnsProps) {
  return (
    <div className={`grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 ${className}`}>
      {columns.map(({ title, items }) => (
        <nav key={title} aria-label={`Footer, ${title.toLowerCase()}`}>
          <p className={titleClassName}>{title}</p>
          <ul className="mt-3 text-white/60">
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
  );
}
