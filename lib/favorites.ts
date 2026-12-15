import { createStored } from "./stored";

// The ids of the products with a heart, newest first
const stored = createStored<string[]>("wearun-favorites", []);

export const useFavorites = stored.useValue;

export function toggleFavorite(id: string) {
  const ids = stored.get();
  stored.set(ids.includes(id) ? ids.filter((other) => other !== id) : [id, ...ids]);
}
