import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

type BuildMetadataParams = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
};

export function buildMetadata({ title, description, path = "/", image, keywords = [] }: BuildMetadataParams): Metadata {
  const canonical = new URL(path, siteConfig.domain).toString();
  const imageUrl = image ? new URL(image, siteConfig.domain).toString() : new URL(siteConfig.defaultOgImage, siteConfig.domain).toString();

  return {
    title,
    description,
    keywords: [...siteConfig.mainKeywords, ...keywords],
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Justi Tratores",
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

