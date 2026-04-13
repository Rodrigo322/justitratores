import type { SiteSettings } from "@/types/content";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsappFloat } from "@/components/layout/whatsapp-float";

type SiteShellProps = {
  children: React.ReactNode;
  site: SiteSettings;
};

export function SiteShell({ children, site }: SiteShellProps) {
  return (
    <>
      <Header site={site} />
      <main className="flex-1">{children}</main>
      <Footer site={site} />
      <WhatsappFloat site={site} />
    </>
  );
}

