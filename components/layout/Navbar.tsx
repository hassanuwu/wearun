import Link from "next/link";
import { logoPath } from "@/lib/logo";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  return (
    <header className="flex h-16 items-center px-4 md:px-8">
      <div className="flex-1">
        <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tighter uppercase">
          {/* The viewBox is cropped to the shape, so the symbol lines up with the page edge */}
          <svg viewBox="18 37 957 475" className="h-5 w-auto fill-current" aria-hidden="true">
            <path d={logoPath} />
          </svg>
          Wearun
        </Link>
      </div>

      <MegaMenu />

      <div className="flex flex-1 justify-end">
        <button type="button" aria-label="Search" className="p-3">
          <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" />
          </svg>
        </button>
        <button type="button" aria-label="Cart" className="p-3">
          <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
            <path d="M5 8h14l1 13H4L5 8Z" />
            <path d="M9 11V6a3 3 0 0 1 6 0v5" />
          </svg>
        </button>
        <MobileMenu />
      </div>
    </header>
  );
}
