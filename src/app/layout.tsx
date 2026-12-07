import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { PROFILE } from "@/lib/profile";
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

const DESCRIPTION = `${PROFILE.name}'s portfolio: ${PROFILE.intro} Pick why you're here and see only the work that matters to you.`;

// Tab title, search result text and the preview shown when the link is shared
// (WhatsApp, KakaoTalk, LinkedIn…). The preview image is opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `PortofoliYou · ${PROFILE.name}`, template: "%s · PortofoliYou" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "PortofoliYou",
    title: `PortofoliYou · ${PROFILE.name}`,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
