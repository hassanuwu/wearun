"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { apex } from "@/lib/lettering";

// The thin gray row above the navbar, on every page except home.
// It scrolls away while the navbar under it stays (see .utility-bar in globals.css)
export function UtilityBar() {
  if (usePathname() === "/") return null;

  return (
    <div className="utility-bar hidden h-9 items-center justify-between bg-[#f5f5f5] px-8 text-xs font-medium text-background lg:flex">
      {/* Our two own lines: the Apex Runner and the Glow shoes */}
      <div className="flex items-center gap-6">
        <Link href="/shop?q=apex#products" aria-label="Apex Runner" className="hover:opacity-60">
          <svg viewBox={`0 0 ${apex.width} ${apex.height}`} className="h-3 w-auto fill-current" aria-hidden="true">
            <path d={apex.path} />
          </svg>
        </Link>
        <Link href="/shop?type=glow#products" aria-label="Glow" className="hover:opacity-60">
          <svg viewBox="0 0 24 24" className="size-4.5 fill-current" aria-hidden="true">
            <path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z" />
          </svg>
        </Link>
      </div>

      {/* shortcut: these do nothing yet, make them links when their pages exist */}
      <ul className="flex divide-x divide-current leading-none">
        {["Find a Store", "Help", "Join Us", "Sign In"].map((label) => (
          <li key={label} className="px-3 last:pr-0">
            <button type="button" className="hover:opacity-60">
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
