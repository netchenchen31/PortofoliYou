import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortfolioFooter from "@/components/PortfolioFooter";
import OwnerBar from "@/components/OwnerBar";
import PortfolioHeader from "@/components/PortfolioHeader";
import { getProfile, shortName } from "@/lib/profiles";

// Frame for every page of one person's portfolio: /<username>/…
// Unknown username → the site's 404 page.

export async function generateMetadata({ params }: LayoutProps<"/[username]">): Promise<Metadata> {
  const profile = await getProfile((await params).username);
  if (!profile) return { title: "Portfolio not found" };
  const description = profile.intro || `${profile.full_name}'s portfolio on PortofoliYou.`;
  return {
    title: { default: `${profile.full_name} · PortofoliYou`, template: `%s · ${shortName(profile)} · PortofoliYou` },
    description,
    openGraph: { type: "profile", title: `${profile.full_name} · PortofoliYou`, description, url: `/${profile.username}` },
  };
}

export default async function PortfolioLayout({ children, params }: LayoutProps<"/[username]">) {
  const profile = await getProfile((await params).username);
  if (!profile) notFound();
  return (
    <>
      <OwnerBar ownerId={profile.id} username={profile.username} />
      <PortfolioHeader profile={profile} />
      {children}
      <PortfolioFooter profile={profile} />
    </>
  );
}
