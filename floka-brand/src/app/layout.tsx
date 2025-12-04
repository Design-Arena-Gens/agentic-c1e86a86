import type { Metadata } from "next";
import {
  Manrope,
  Playfair_Display as PlayfairDisplay,
} from "next/font/google";
import "./globals.css";

const brandSans = Manrope({
  variable: "--font-brand-sans",
  subsets: ["latin"],
  display: "swap",
});

const brandSerif = PlayfairDisplay({
  variable: "--font-brand-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Floka Brand System",
  description:
    "Comprehensive brand identity system and assets for Floka hydration products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${brandSans.variable} ${brandSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
