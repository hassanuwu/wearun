"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { shoesFor, typesFor } from "@/data/products";
import { links } from "./links";

// The links in the navbar. Men and Women open a wide panel while the mouse or the keyboard is on them
export function MegaMenu() {
  const [open, setOpen] = useState<string | null>(null);
  const isStore = usePathname() !== "/";
  const close = () => setOpen(null);

  return (
    // data-solid makes the navbar white (globals.css): on every page except home, and while a panel is open
    <nav
      data-solid={isStore || open ? "" : undefined}
      aria-label="Main"
      className="hidden h-full text-sm md:flex"
      onMouseLeave={close}
      onKeyDown={(event) => event.key === "Escape" && close()}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
    >
      {links.map(({ label, href, group }) => {
        const isOpen = open === href;
        const enter = () => setOpen(group ? href : null);
        return (
          <div key={href} onMouseEnter={enter} onFocus={enter}>
            <Link
              href={href}
              onClick={close}
              aria-expanded={group && isOpen}
              className="flex h-full items-center px-4 underline-offset-8 hover:underline"
            >
              {label}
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
  // one link per shoe name, so the five Apex colors count once
  const names = [...new Map(shoesFor(group).map((shoe) => [shoe.name, shoe])).values()];

  return (
    <div
      className="absolute inset-x-0 top-full flex justify-center gap-20 border-t border-black/10 bg-white px-8 py-10 text-background transition-opacity duration-200 starting:opacity-0"
    >
      <div>
        <p className="font-medium">Shoes</p>
        <ul className="mt-2 text-black/60">
          <li>
            <MenuLink href={href} onPick={onPick}>{`All ${label.toLowerCase()}'s shoes`}</MenuLink>
          </li>
          {types.map(({ type, query }) => (
            <li key={type}>
              <MenuLink href={`${href}${query}#shoes`} onPick={onPick}>{type}</MenuLink>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="font-medium">By name</p>
        <ul className="mt-2 text-black/60">
          {names.map(({ id, name }) => (
            <li key={id}>
              <MenuLink href={`${href}#${id}`} onPick={onPick}>{name}</MenuLink>
            </li>
          ))}
        </ul>
      </div>
      <Link href={`${href}${types[0].query}#shoes`} onClick={onPick} className="relative h-52 w-96 text-white">
        <Image src={types[0].photo} alt="" fill sizes="24rem" className="object-cover" />
        <span className="absolute bottom-4 left-5 font-display text-2xl">Made for the run</span>
      </Link>
    </div>
  );
}

function MenuLink({ href, onPick, children }: { href: string; onPick: () => void; children: string }) {
  return (
    <Link href={href} onClick={onPick} className="block py-1.5 transition-colors hover:text-black">
      {children}
    </Link>
  );
}
