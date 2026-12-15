import Link from "next/link";
import { logoPath } from "@/lib/logo";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { SearchField } from "./SearchField";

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

      <div className="flex flex-1 items-center justify-end">
        <SearchField className="mx-3 hidden h-9 w-42 md:flex lg:w-32 xl:w-42" />
        {/* shortcut: favorites and the bag do nothing yet, the cart drawer comes with the product pages */}
        <button type="button" aria-label="Favorites" className="p-2.5">
          <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
            <path d="M12 20.5 4.2 12.7a4.9 4.9 0 0 1 0-7 4.9 4.9 0 0 1 7 0l.8.8.8-.8a4.9 4.9 0 0 1 7 0 4.9 4.9 0 0 1 0 7L12 20.5Z" />
          </svg>
        </button>
        <button type="button" aria-label="Bag" className="p-2.5 lg:-mr-2.5">
          <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
            <path d="M3.75 8h16.5v9.5a3 3 0 0 1-3 3H6.75a3 3 0 0 1-3-3V8Z" />
            <path d="M8 8V6.25a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 2.5 2.5V8" />
          </svg>
        </button>
        <MobileMenu />
      </div>
    </header>
  );
}
