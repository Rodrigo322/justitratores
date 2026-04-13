import { fallbackContent } from "@/lib/content/fallback-data";
import { sanityClient } from "@/lib/sanity/client";
import { isSanityConfigured } from "@/lib/sanity/env";
import { queries } from "@/lib/sanity/queries";
import type { QueryParams } from "@sanity/client";
import type {
  AboutContent,
  BlogPost,
  ContactContent,
  HomePageContent,
  PartCategory,
  Product,
  ProductCategory,
  Service,
  SiteSettings,
} from "@/types/content";

async function fetchFromSanity<T>(query: string, params: QueryParams = {}) {
  if (!isSanityConfigured || !sanityClient) return null;

  try {
    return await sanityClient.fetch<T>(query, params, {
      next: { revalidate: 60 },
    });
  } catch (error) {
    console.error("Erro ao consultar Sanity:", error);
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await fetchFromSanity<SiteSettings>(queries.siteSettings);
  return data ?? fallbackContent.site;
}

export async function getHomePage(): Promise<HomePageContent> {
  const data = await fetchFromSanity<HomePageContent>(queries.homePage);
  return data ?? fallbackContent.home;
}

export async function getAboutPage(): Promise<AboutContent> {
  const data = await fetchFromSanity<AboutContent>(queries.aboutPage);
  return data ?? fallbackContent.about;
}

export async function getContactPage(): Promise<ContactContent> {
  const data = await fetchFromSanity<ContactContent>(queries.contactPage);
  return data ?? fallbackContent.contact;
}

export async function getProductCategories(): Promise<ProductCategory[]> {
  const data = await fetchFromSanity<ProductCategory[]>(queries.categories);
  return data && data.length > 0 ? data : fallbackContent.categories;
}

export async function getProductCategoryBySlug(slug: string): Promise<ProductCategory | null> {
  const data = await fetchFromSanity<ProductCategory>(queries.categoryBySlug, { slug });
  if (data) return data;
  return fallbackContent.categories.find((category) => category.slug === slug) ?? null;
}

export async function getProducts(): Promise<Product[]> {
  const data = await fetchFromSanity<Product[]>(queries.products);
  return data && data.length > 0 ? data : fallbackContent.products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const data = await fetchFromSanity<Product>(queries.productBySlug, { slug });
  if (data) return data;
  return fallbackContent.products.find((product) => product.slug === slug) ?? null;
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((product) => product.categorySlug === categorySlug);
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((item) => item.featured).slice(0, limit);
}

export async function getRelatedProducts(slug: string, categorySlug: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((product) => product.categorySlug === categorySlug && product.slug !== slug).slice(0, 3);
}

export async function getServices(): Promise<Service[]> {
  const data = await fetchFromSanity<Service[]>(queries.services);
  return data && data.length > 0 ? data : fallbackContent.services;
}

export async function getFeaturedServices(limit = 4): Promise<Service[]> {
  const services = await getServices();
  return services.filter((item) => item.featured).slice(0, limit);
}

export async function getPartCategories(): Promise<PartCategory[]> {
  const data = await fetchFromSanity<PartCategory[]>(queries.partCategories);
  return data && data.length > 0 ? data : fallbackContent.partCategories;
}

export async function getPosts(): Promise<BlogPost[]> {
  const data = await fetchFromSanity<BlogPost[]>(queries.posts);
  return data && data.length > 0 ? data : fallbackContent.posts;
}

export async function getRecentPosts(limit = 3): Promise<BlogPost[]> {
  const posts = await getPosts();
  return posts.slice(0, limit);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const data = await fetchFromSanity<BlogPost>(queries.postBySlug, { slug });
  if (data) return data;
  return fallbackContent.posts.find((post) => post.slug === slug) ?? null;
}

