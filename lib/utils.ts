import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export function toWhatsappLink(rawNumber: string, text?: string) {
  const clean = rawNumber.replace(/\D/g, "");
  const message = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${clean}${message}`;
}

export function safeText(input: string) {
  return input.replace(/[<>]/g, "").trim();
}

