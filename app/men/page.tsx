import type { Metadata } from "next";
import { StorePage } from "@/components/product/StorePage";

export const metadata: Metadata = { title: "Men | Wearun" };

export default function MenPage() {
  return <StorePage title="Men" group="men" />;
}
