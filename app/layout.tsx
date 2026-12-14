import type { Metadata } from "next";
import { Geist, Italiana } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// The elegant font for big names and headings
const italiana = Italiana({
  variable: "--font-italiana",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wearun",
  description: "Wearun, a fictional premium sneaker brand.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${italiana.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
        {/* Difference blending keeps the white navbar readable: it turns dark over light areas */}
        <div className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
          <Navbar />
        </div>
        {children}
      </body>
    </html>
  );
}
