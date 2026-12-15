import type { Metadata } from "next";
import { Geist, Italiana } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollCatchUp } from "@/components/layout/ScrollCatchUp";
import { UtilityBar } from "@/components/layout/UtilityBar";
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
        <UtilityBar />
        <div className="navbar">
          <Navbar />
        </div>
        {children}
        <Footer />
        <ScrollCatchUp />
      </body>
    </html>
  );
}
