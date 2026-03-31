import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

/* ─────────────────────────────────────────
   EDIT THESE PER PROJECT
   ───────────────────────────────────────── */
const SITE_NAME    = "YOUR SITE NAME";
const SITE_TITLE   = "YOUR SITE — Tagline goes here";
const SITE_DESC    = "Your site description. One to two sentences that explain what you do and who you serve.";
const SITE_URL     = "https://www.yoursite.com";
const SITE_OG_IMG  = "/og-image.png"; // Add your OG image to /public
/* ───────────────────────────────────────── */

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESC,
  keywords: ["keyword1", "keyword2", "keyword3"],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESC,
    images: [{ url: SITE_OG_IMG, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESC,
    images: [SITE_OG_IMG],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
