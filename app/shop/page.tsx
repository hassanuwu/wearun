import type { Metadata } from "next";
import { StorePage } from "@/components/product/StorePage";

export const metadata: Metadata = { title: "Shop all | Wearun" };

export default function ShopPage() {
  return <StorePage title="Shop all" />;
}
