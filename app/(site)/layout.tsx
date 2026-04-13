import { SiteShell } from "@/components/layout/site-shell";
import { getSiteSettings } from "@/lib/content/repository";

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const site = await getSiteSettings();

  return <SiteShell site={site}>{children}</SiteShell>;
}

