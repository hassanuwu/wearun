import Link from "next/link";
import { MobileMenu } from "./MobileMenu";

// shortcut: placeholder links, switch to real routes when those pages exist (Stage 2)
const links = [
  { label: "Men", href: "#men" },
  { label: "Women", href: "#women" },
  { label: "Collection", href: "#collection" },
  { label: "Story", href: "#story" },
];

export function Navbar() {
  return (
    <header className="flex h-16 items-center px-4 md:px-8">
      <div className="flex-1">
        <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
          Wearun
        </Link>
      </div>

      <nav aria-label="Main" className="hidden gap-8 text-sm md:flex">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-foreground/70 transition-colors hover:text-foreground"
          >
            {link.label}
          </a>
        ))}
      </nav>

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
        <MobileMenu links={links} />
      </div>
    </header>
  );
}
