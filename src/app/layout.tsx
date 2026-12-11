import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { brand } from "@/data/brand";
import Providers from "@/components/Providers";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["opsz"] });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = `${brand.name} — Authentic Masalas & Spices`;

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title,
  description: brand.description,
  openGraph: {
    title,
    description: brand.description,
    type: "website",
    siteName: brand.fullName,
    images: [{ url: "/images/products/garam-masala.webp", width: 737, height: 1125, alt: `${brand.name} Garam Masala` }],
  },
  twitter: { card: "summary_large_image", title, description: brand.description },
};

export const viewport: Viewport = { themeColor: "#1d0c08", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
