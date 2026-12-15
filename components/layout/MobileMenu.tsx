"use client";

import Link from "next/link";
import { useRef } from "react";
import { links } from "./links";
import { SearchField } from "./SearchField";

export function MobileMenu() {
  const menu = useRef<HTMLDivElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        popoverTarget="mobile-menu"
        className="p-3 lg:hidden"
      >
        <svg viewBox="0 0 24 24" className="size-5 stroke-current stroke-[1.5]" aria-hidden="true">
          <path d="M3 8h18M3 16h18" />
        </svg>
      </button>

      <div
        ref={menu}
        id="mobile-menu"
        popover="auto"
        className="fixed inset-0 h-dvh w-full flex-col overflow-y-auto bg-background p-4 text-foreground open:flex lg:hidden"
      >
        <button
          type="button"
          aria-label="Close menu"
          popoverTarget="mobile-menu"
          popoverTargetAction="hide"
          className="self-end p-3"
        >
          <svg viewBox="0 0 24 24" className="size-5 stroke-current stroke-[1.5]" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" />
          </svg>
        </button>

        <SearchField className="mx-4 my-4 h-12 shrink-0 px-2" onSearch={() => menu.current?.hidePopover()} />

        <nav aria-label="Mobile" className="flex flex-col gap-4 p-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => menu.current?.hidePopover()}
              className="text-4xl font-bold tracking-tighter"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
