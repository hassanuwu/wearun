import { productById } from "@/data/products";
import { createStored } from "./stored";

// The browser only remembers which product, size and how many. Names and prices always come from data/products.ts
type Line = { id: string; size: string; count: number };

export const MAX_COUNT = 10;
const stored = createStored<Line[]>("wearun-bag", []);

// The lines with their product. A product that left the store drops out of the bag
export function useBag() {
  const lines = stored.useValue().flatMap((line) => {
    const product = productById(line.id);
    return product ? [{ ...line, product }] : [];
  });
  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.count, 0),
    total: lines.reduce((sum, line) => sum + line.count * line.product.price, 0),
  };
}

const isSame = (line: Line, id: string, size: string) => line.id === id && line.size === size;

export function addToBag(id: string, size: string) {
  const lines = stored.get();
  const old = lines.find((line) => isSame(line, id, size));
  if (old) setCount(id, size, Math.min(old.count + 1, MAX_COUNT));
  else stored.set([...lines, { id, size, count: 1 }]);
}

// 0 takes the line out
export function setCount(id: string, size: string, count: number) {
  const lines = stored.get().map((line) => (isSame(line, id, size) ? { ...line, count } : line));
  stored.set(lines.filter((line) => line.count > 0));
}

// The drawer is one <dialog> in the navbar. Any button can open it through here
let drawer: HTMLDialogElement | null = null;

export function setDrawer(dialog: HTMLDialogElement | null) {
  drawer = dialog;
}
export function openBag() {
  drawer?.showModal();
}
export function closeBag() {
  drawer?.close();
}
