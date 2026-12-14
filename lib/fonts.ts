import { Russo_One } from "next/font/google";

// For the giant shoe name. Next.js downloads it once at build time and serves it from our own site
export const display = Russo_One({ weight: "400", subsets: ["latin"] });
