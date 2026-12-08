import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-cormorant",
  display: "swap",
});

const siteUrl = process.env.SITE_URL ?? "https://offers.bluekarmasecrets.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Blue Karma Secrets — Bali Offers & Guest Services",
    template: "%s",
  },
  description:
    "Exclusive offers, guest directories and direct booking for Blue Karma Dijiwa's boutique hotels and sanctuaries in Bali.",
  openGraph: {
    type: "website",
    siteName: "Blue Karma Secrets",
  },
};

export const viewport: Viewport = {
  themeColor: "#16202b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
