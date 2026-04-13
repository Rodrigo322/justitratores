"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { SiteSettings } from "@/types/content";
import { Button } from "@/components/ui/button";
import { cn, toWhatsappLink } from "@/lib/utils";

type HeaderProps = {
  site: SiteSettings;
};

export function Header({ site }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-all duration-300",
        isScrolled
          ? "border-white/10 bg-[rgba(6,16,34,0.85)] shadow-[0_18px_36px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[84px] max-w-[1220px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-3">
          <span className="h-9 w-9 rounded-full bg-[var(--accent)] shadow-[0_10px_20px_-12px_rgba(245,169,0,0.9)]" />
          <div className="leading-tight">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">New Holland</p>
            <p className="font-heading text-base tracking-wide text-white">{site.logoText}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {site.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 transition-colors duration-300 hover:text-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={toWhatsappLink(site.whatsapp, "Olá! Quero um orçamento para minha operação.")}>
            Peça um orçamento
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-white/10 bg-[rgba(4,12,26,0.98)] px-4 pb-5 transition-all duration-300 lg:hidden",
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 overflow-hidden opacity-0",
        )}
      >
        <nav className="mt-4 flex flex-col gap-4">
          {site.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button
          className="mt-5 w-full"
          href={toWhatsappLink(site.whatsapp, "Olá! Quero um orçamento para minha operação.")}
        >
          Peça um orçamento
        </Button>
      </div>
    </header>
  );
}

