import Link from "next/link";
import { logoPath } from "@/lib/logo";
import { BackButton } from "./BackButton";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { NavIcons } from "./NavIcons";
import { SearchField } from "./SearchField";

export function Navbar() {
  return (
    <header className="flex h-16 items-center px-4 md:px-8">
      <div className="flex flex-1 items-center">
        <BackButton />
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
        <SearchField className="mx-3 hidden h-9 w-42 md:flex lg:mx-1 lg:w-32 xl:mx-3 xl:w-42" />
        <NavIcons />
        <MobileMenu />
      </div>
    </header>
  );
}
