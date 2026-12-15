import type { Metadata } from "next";
import { FavoriteList } from "@/components/product/FavoriteList";

export const metadata: Metadata = { title: "Favorites | Wearun" };

export default function FavoritesPage() {
  return (
    <main className="min-h-[70svh] flex-1 bg-white px-4 pt-12 pb-24 text-background md:px-8">
      <h1 className="font-display text-6xl md:text-7xl">Favorites</h1>
      <FavoriteList />
    </main>
  );
}
