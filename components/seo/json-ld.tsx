import { siteConfig } from "@/lib/constants";

type JsonLdProps = {
  data: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }),
      }}
    />
  );
}

export function buildOrganizationSchema(params: {
  name: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  latitude: string;
  longitude: string;
}) {
  return {
    "@type": "AutoDealer",
    name: params.name,
    description: params.description,
    url: siteConfig.domain,
    telephone: params.phone,
    email: params.email,
    image: new URL(siteConfig.defaultOgImage, siteConfig.domain).toString(),
    areaServed: `Goiás, Brasil`,
    address: {
      "@type": "PostalAddress",
      streetAddress: params.address,
      addressLocality: params.city,
      addressRegion: params.state,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: params.latitude,
      longitude: params.longitude,
    },
  };
}

