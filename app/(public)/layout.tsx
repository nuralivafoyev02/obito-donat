import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SupportDrawer } from "@/components/shared/support-drawer";

export default function PublicLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteHeader />
      <div className="mobile-shell min-w-0">{children}</div>
      <SiteFooter />
      <SupportDrawer />
      <MobileTabBar />
    </>
  );
}
