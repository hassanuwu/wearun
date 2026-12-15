"use client";

import Image from "next/image";
import Link from "next/link";
import { CloseButton } from "@/components/ui/CloseButton";
import { isCutout } from "@/data/products";
import { closeBag, MAX_COUNT, setCount, setDrawer, useBag } from "@/lib/bag";

// Slides in from the right. A <dialog> keeps the keyboard inside, closes with Escape and goes on top of everything
export function BagDrawer() {
  const { lines, count, total } = useBag();

  return (
    <dialog
      ref={setDrawer}
      aria-label="Bag"
      onClick={(event) => event.target === event.currentTarget && closeBag()} // a click on the dark part next to it
      className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-white text-base font-normal text-background"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between py-4 pr-3 pl-6">
          <h2 className="text-xl font-medium">Bag {count > 0 && <span className="text-black/60">({count})</span>}</h2>
          <CloseButton />
        </div>

        {count === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6">
            <p className="font-display text-5xl leading-none">Nothing in here yet</p>
            <Link
              href="/shop#products"
              onClick={closeBag}
              className="rounded-full bg-background px-8 py-4 font-medium text-white transition-opacity hover:opacity-80"
            >
              Find your pair
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto overscroll-contain px-6">
              {lines.map((line) => (
                <BagLine key={line.id + line.size} {...line} />
              ))}
            </ul>
            <div className="border-t border-black/10 px-6 pt-5 pb-6">
              <dl className="grid grid-cols-2 gap-y-1">
                <dt className="text-black/60">Delivery</dt>
                <dd className="text-right">Free</dd>
                <dt className="font-medium">Total</dt>
                <dd className="text-right font-medium">${total}</dd>
              </dl>
              {/* shortcut: there is no checkout, it comes with the payment test mode in Stage 5 */}
              <button type="button" disabled className="mt-5 w-full rounded-full bg-black/10 py-4 font-medium text-black/60">
                Checkout opens soon
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

function BagLine({ id, size, count, product }: ReturnType<typeof useBag>["lines"][number]) {
  const href = `/product/${id}`;

  return (
    <li className="flex gap-4 border-b border-black/10 py-5">
      <Link href={href} onClick={closeBag} tabIndex={-1} aria-hidden="true" className="relative size-28 shrink-0 bg-[#efefef]">
        <Image src={product.image} alt="" fill sizes="7rem" className={`object-contain ${isCutout(product) ? "p-2" : ""}`} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3 font-medium">
          <Link href={href} onClick={closeBag} className="hover:opacity-60">
            {product.name}
          </Link>
          <p>${product.price * count}</p>
        </div>
        <p className="text-sm text-black/60">{product.color}</p>
        <p className="text-sm text-black/60">{size}</p>
        <div className="mt-auto -ml-3 flex items-center text-sm">
          <Step label={`One less ${product.name}`} sign="−" onClick={() => setCount(id, size, count - 1)} />
          <span aria-live="polite" className="w-6 text-center tabular-nums">
            {count}
          </span>
          <Step
            label={`One more ${product.name}`}
            sign="+"
            disabled={count >= MAX_COUNT}
            onClick={() => setCount(id, size, count + 1)}
          />
          <button
            type="button"
            onClick={() => setCount(id, size, 0)}
            className="ml-auto cursor-pointer py-2 text-black/60 underline underline-offset-4 hover:text-black"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

type StepProps = { label: string; sign: string; disabled?: boolean; onClick: () => void };

function Step({ label, sign, disabled, onClick }: StepProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 cursor-pointer place-items-center rounded-full text-lg hover:bg-black/5 disabled:cursor-default disabled:opacity-30"
    >
      {sign}
    </button>
  );
}
