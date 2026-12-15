"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

// New in browsers, so TypeScript does not know it yet. canGoBack is true only when the page before this one is also on our site
type WithNavigation = Window & { navigation?: { canGoBack: boolean } };

// The arrow in front of the logo, on every page except home. Someone who arrived from outside goes to the homepage
export function BackButton() {
  const router = useRouter();
  if (usePathname() === "/") return null;

  return (
    <Link
      href="/"
      aria-label="Back"
      onNavigate={(event) => {
        if (!(window as WithNavigation).navigation?.canGoBack) return;
        event.preventDefault();
        router.back();
      }}
      className="-ml-2 grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/10 md:mr-1"
    >
      <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
        <path d="M20 12H4.5M11 5.5 4.5 12l6.5 6.5" />
      </svg>
    </Link>
  );
}
