import type { Metadata, Viewport } from "next";
import { Manrope, Rajdhani } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/constants";

const headingFont = Rajdhani({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: "Justi Tratores | Concessionária New Holland em Goiás",
  description:
    "Site institucional da Justi Tratores com produtos New Holland, assistência técnica especializada, peças genuínas e atendimento comercial em Goiás.",
  applicationName: "Justi Tratores",
  authors: [{ name: "Justi Tratores" }],
  creator: "Justi Tratores",
  publisher: "Justi Tratores",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "agronegócio",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#061328",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${headingFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

