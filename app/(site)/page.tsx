import { JsonLd, buildOrganizationSchema } from "@/components/seo/json-ld";
import { AuthorityBlock } from "@/components/sections/home/authority-block";
import { BlogPreview } from "@/components/sections/home/blog-preview";
import { BrandBlock } from "@/components/sections/home/brand-block";
import { CategoryShortcuts } from "@/components/sections/home/category-shortcuts";
import { FeaturedProducts } from "@/components/sections/home/featured-products";
import { FinalCta } from "@/components/sections/home/final-cta";
import { HomeHero } from "@/components/sections/home/home-hero";
import { InstitutionalBlock } from "@/components/sections/home/institutional-block";
import { ServicesHighlight } from "@/components/sections/home/services-highlight";
import {
  getFeaturedProducts,
  getFeaturedServices,
  getHomePage,
  getProductCategories,
  getRecentPosts,
  getSiteSettings,
} from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Justi Tratores | Concessionária New Holland em Goiás",
  description:
    "Conheça a Justi Tratores, concessionária New Holland em Goiás, com showroom de máquinas agrícolas, serviços técnicos, peças genuínas e atendimento comercial especializado.",
  path: "/",
});

export default async function HomePage() {
  const [site, home, categories, products, services, posts] = await Promise.all([
    getSiteSettings(),
    getHomePage(),
    getProductCategories(),
    getFeaturedProducts(5),
    getFeaturedServices(4),
    getRecentPosts(3),
  ]);

  return (
    <>
      <JsonLd
        data={buildOrganizationSchema({
          name: site.siteName,
          description: site.tagline,
          phone: site.phone,
          email: site.email,
          address: site.address,
          city: site.city,
          state: site.state,
          latitude: site.latitude,
          longitude: site.longitude,
        })}
      />

      <HomeHero hero={home.hero} />
      <CategoryShortcuts categories={categories} />
      <InstitutionalBlock content={home.institutional} />
      <FeaturedProducts products={products} categories={categories} />
      <ServicesHighlight services={services} />
      <AuthorityBlock content={home.authority} />
      <BrandBlock content={home.brand} />
      <BlogPreview posts={posts} />
      <FinalCta content={home.finalCta} />
    </>
  );
}

