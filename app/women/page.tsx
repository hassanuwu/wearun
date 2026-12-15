import type { Metadata } from "next";
import { StorePage } from "@/components/product/StorePage";

export const metadata: Metadata = { title: "Women | Wearun" };

export default function WomenPage() {
  return <StorePage title="Women" group="women" />;
}
