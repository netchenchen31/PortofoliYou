import PlatformFooter from "@/components/PlatformFooter";
import PlatformHeader from "@/components/PlatformHeader";

// Frame for the platform pages: home, login, sign-up, onboarding, dashboard
export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PlatformHeader />
      {children}
      <PlatformFooter />
    </>
  );
}
