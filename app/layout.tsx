import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

// Brand font: Montserrat — a free, geometric sans in the same spirit as
// Gotham. It serves both the body text (--font-sans) and the display
// headings (--font-display); the mapping lives in app/globals.css.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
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
    "Exclusive offers, guest directories and direct booking for Blue Karma Secrets' boutique hotels and sanctuaries in Bali.",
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
    <html lang="en" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
