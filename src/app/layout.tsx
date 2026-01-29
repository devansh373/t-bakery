import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Artisan Bakes | Handcrafted Sourdough & Pastries",
  description:
    "Experience the finest handcrafted sourdough and artisanal pastries. Freshly baked every morning with love and the finest ingredients.",
  keywords: [
    "bakery",
    "sourdough",
    "pastries",
    "artisan bread",
    "freshly baked",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
