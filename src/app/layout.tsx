import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Address of the live site; Vercel provides it when building, the fallback is for local runs
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portofoli-you.vercel.app";

const DESCRIPTION =
  "PortofoliYou: portfolios that adapt to who's looking. Visitors say why they're here (hiring, " +
  "collaborating, research or just exploring) and see only the work that matters to them.";

// Default tab title, description and link preview; each portfolio sets its own
// in [username]/layout.tsx. The preview images are the opengraph-image files.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "PortofoliYou · Portfolios that adapt to who's looking", template: "%s · PortofoliYou" },
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: "PortofoliYou", description: DESCRIPTION, url: "/" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
