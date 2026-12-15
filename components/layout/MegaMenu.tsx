"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { productsFor, typesFor } from "@/data/products";
import { RollText } from "@/components/ui/RollText";
import { links, typeLinks } from "./links";

// The links in the navbar. Men and Women open a wide panel while the mouse or the keyboard is on them
export function MegaMenu() {
  const [open, setOpen] = useState<string | null>(null);
  const isStore = usePathname() !== "/";
  const close = () => setOpen(null);

  return (
    // data-solid makes the navbar dark (globals.css): on every page except home, and while a panel is open
    <nav
      data-solid={isStore || open ? "" : undefined}
      aria-label="Main"
      className="hidden h-full font-medium md:flex"
      onMouseLeave={close}
      onKeyDown={(event) => event.key === "Escape" && close()}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
    >
      {links.map((link) => {
        const { label, href, group } = link;
        const isOpen = open === href;
        const enter = () => setOpen(group ? href : null);
        return (
          // The types only fit on wide screens, the full screen menu has them too
          <div key={href} className={typeLinks.includes(link) ? "hidden xl:block" : ""} onMouseEnter={enter} onFocus={enter}>
            <Link
              href={href}
              onClick={close}
              aria-expanded={group && isOpen}
              className="group flex h-full items-center px-3 xl:px-2.5"
            >
              <RollText>{label}</RollText>
            </Link>
            {group && isOpen && <Panel label={label} href={href} group={group} onPick={close} />}
          </div>
        );
      })}
    </nav>
  );
}

type PanelProps = Required<(typeof links)[number]> & { onPick: () => void };

function Panel({ label, href, group, onPick }: PanelProps) {
  const types = typesFor(group);
  // one link per product name, so the five Apex colors count once
  const names = [...new Map(productsFor(group).map((product) => [product.name, product])).values()];
  const nameLinks = (accessories: boolean) =>
    names
      .filter(({ type }) => (type === "Accessories") === accessories)
      .map(({ id, name }) => ({ label: name, href: `/product/${id}` }));

  return (
    <div className="absolute inset-x-0 top-full flex justify-center gap-10 border-t border-white/10 bg-background px-8 py-10 text-sm font-normal text-foreground transition-opacity duration-200 lg:gap-16 starting:opacity-0">
      <Column
        title="Shop"
        onPick={onPick}
        items={[
          { label: `All ${label.toLowerCase()}'s`, href },
          ...types.map(({ type, query }) => ({ label: type, href: `${href}${query}#products` })),
        ]}
      />
      <Column title="Shoes" onPick={onPick} items={nameLinks(false)} />
      <Column title="Accessories" onPick={onPick} items={nameLinks(true)} />
      {/* the first two types, Running and Glow */}
      {types.slice(0, 2).map(({ type, photo, query }, index) => (
        <Link
          key={type}
          href={`${href}${query}#products`}
          onClick={onPick}
          className={`relative h-60 w-56 overflow-hidden text-white ${index > 0 ? "-ml-6 hidden lg:block lg:-ml-12" : ""}`}
        >
          <Image src={photo} alt="" fill sizes="24rem" className="object-cover" />
          <span className="absolute bottom-4 left-5 font-display text-2xl">{type}</span>
        </Link>
      ))}
    </div>
  );
}

type ColumnProps = { title: string; items: { label: string; href: string }[]; onPick: () => void };

function Column({ title, items, onPick }: ColumnProps) {
  return (
    <div>
      <p className="font-medium">{title}</p>
      <ul className="mt-2 text-white/60">
        {items.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} onClick={onPick} className="block py-1.5 transition-colors hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
