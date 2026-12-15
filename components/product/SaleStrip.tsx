import Link from "next/link";

// The sale line that keeps moving. Two equal halves: when the first one has left, it starts over without a jump.
// It stops under the mouse or the keyboard, and for people who turned animations off
export function SaleStrip() {
  return (
    <Link
      href="/shop?type=sale#products"
      aria-label="After Dark Sale: 25% off select styles"
      className="group flex h-11 items-center overflow-hidden bg-white text-sm font-medium whitespace-nowrap text-background"
    >
      <span aria-hidden="true" className="sale-strip flex group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused]">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} className="px-8">
            {index % 2 ? "25% off select styles" : "After Dark Sale"}
          </span>
        ))}
      </span>
    </Link>
  );
}
