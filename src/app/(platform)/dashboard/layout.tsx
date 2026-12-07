import type { Metadata } from "next";

// Keep every dashboard page out of search engines
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return children;
}
