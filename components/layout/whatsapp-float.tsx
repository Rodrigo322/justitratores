"use client";

import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/types/content";
import { toWhatsappLink } from "@/lib/utils";

type WhatsappFloatProps = {
  site: SiteSettings;
};

export function WhatsappFloat({ site }: WhatsappFloatProps) {
  return (
    <a
      href={toWhatsappLink(site.whatsapp, "Olá! Vim pelo site e gostaria de atendimento.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#0b2617] shadow-[0_18px_30px_-16px_rgba(37,211,102,0.9)] transition-transform duration-300 hover:-translate-y-1"
    >
      <MessageCircle size={24} />
    </a>
  );
}

