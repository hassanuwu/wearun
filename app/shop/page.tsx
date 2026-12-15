import type { Metadata } from "next";
import { StorePage } from "@/components/product/StorePage";

export const metadata: Metadata = { title: "All shoes | Wearun" };

export default function ShopPage() {
  return <StorePage title="All shoes" />;
}
