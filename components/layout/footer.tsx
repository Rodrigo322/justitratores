import Link from "next/link";
import type { SiteSettings } from "@/types/content";

type FooterProps = {
  site: SiteSettings;
};

export function Footer({ site }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#020815] py-14">
      <div className="mx-auto grid w-full max-w-[1220px] gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Justi Tratores</p>
          <h2 className="mt-3 font-heading text-2xl text-white">Concessionária New Holland em Goiás</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">{site.tagline}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Links úteis</p>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            {site.footerLinks.map((item) => (
              <li key={item.href}>
                <Link className="transition-colors duration-300 hover:text-[var(--accent)]" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Contato</p>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            <li>{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.address}</li>
            <li>
              {site.city} - {site.state}
            </li>
            <li>{site.openingHours}</li>
          </ul>
          <div className="mt-5 flex gap-4 text-sm">
            {site.socialLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-white/70 transition-colors duration-300 hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <p className="mx-auto mt-12 w-full max-w-[1220px] px-4 text-xs text-white/40 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {site.legalName}. Todos os direitos reservados.
      </p>
    </footer>
  );
}

