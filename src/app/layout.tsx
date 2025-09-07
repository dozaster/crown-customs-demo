import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crown Customs & Coatings • Wraps • PPF • Ceramic • Wheels • Chicago",
  description:
    "Wraps, PPF, ceramic coatings, custom wheels, tint & aero in Elk Grove Village. Crown Customs serves Chicago with premium materials and expert install.",
  openGraph: {
    title: "Crown Customs & Coatings",
    description: "Chicago’s wrap, PPF, ceramic, and wheel experts.",
    url: "https://www.crowncustoms.net/",
    type: "website",
    images: [{ url: "https://www.crowncustoms.net/og-1.jpg" }],
  },
  metadataBase: new URL("https://www.crowncustoms.net"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}