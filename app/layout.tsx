import type { Metadata } from "next";
import { Anton, Geist } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wearun",
  description: "Wearun, a fictional premium sneaker brand.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${anton.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
