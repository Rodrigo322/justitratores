import { groq } from "next-sanity";

export const queries = {
  siteSettings: groq`*[_type == "siteSettings"][0]{
    siteName,
    legalName,
    tagline,
    seoDefaultTitle,
    seoDefaultDescription,
    whatsapp,
    phone,
    email,
    address,
    city,
    state,
    openingHours,
    latitude,
    longitude,
    logoText,
    navItems[]{label, href},
    footerLinks[]{label, href},
    socialLinks[]{label, href}
  }`,
  homePage: groq`*[_type == "homePage"][0]{
    hero{
      kicker,
      title,
      highlightedText,
      subtitle,
      "backgroundImage": coalesce(backgroundImage.asset->url, backgroundImageUrl),
      primaryCta{label, href},
      secondaryCta{label, href}
    },
    institutional{
      title,
      description,
      "mediaImage": coalesce(mediaImage.asset->url, mediaImageUrl),
      mediaAlt,
      cta{label, href}
    },
    authority{
      title,
      description,
      stats[]{label, value, description},
      badges
    },
    brand{
      title,
      description,
      "image": coalesce(image.asset->url, imageUrl),
      cta{label, href}
    },
    finalCta{
      title,
      description,
      primaryCta{label, href},
      secondaryCta{label, href}
    }
  }`,
  aboutPage: groq`*[_type == "aboutPage"][0]{
    heroTitle,
    heroDescription,
    history,
    mission,
    vision,
    values,
    teamHighlights,
    "structureImage": coalesce(structureImage.asset->url, structureImageUrl)
  }`,
  contactPage: groq`*[_type == "contactPage"][0]{
    title,
    description,
    whatsapp,
    phone,
    email,
    address,
    city,
    state,
    openingHours,
    mapEmbedUrl,
    budgetCta
  }`,
  categories: groq`*[_type == "productCategory"]|order(title asc){
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    description,
    "image": coalesce(image.asset->url, imageUrl),
    icon,
    featured
  }`,
  categoryBySlug: groq`*[_type == "productCategory" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    description,
    "image": coalesce(image.asset->url, imageUrl),
    icon,
    featured
  }`,
  products: groq`*[_type == "product"]|order(title asc){
    _id,
    title,
    "slug": slug.current,
    "categorySlug": category->slug.current,
    excerpt,
    description,
    "gallery": gallery[].asset->url,
    highlights,
    specifications[]{label, value},
    seoTitle,
    seoDescription,
    featured
  }`,
  productBySlug: groq`*[_type == "product" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    "categorySlug": category->slug.current,
    excerpt,
    description,
    "gallery": gallery[].asset->url,
    highlights,
    specifications[]{label, value},
    seoTitle,
    seoDescription,
    featured
  }`,
  services: groq`*[_type == "service"]|order(title asc){
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    description,
    bullets,
    "image": coalesce(image.asset->url, imageUrl),
    featured
  }`,
  partCategories: groq`*[_type == "partCategory"]|order(title asc){
    _id,
    title,
    "slug": slug.current,
    description,
    "image": coalesce(image.asset->url, imageUrl)
  }`,
  posts: groq`*[_type == "blogPost"]|order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    excerpt,
    "coverImage": coalesce(coverImage.asset->url, coverImageUrl),
    publishedAt,
    author,
    content,
    seoTitle,
    seoDescription
  }`,
  postBySlug: groq`*[_type == "blogPost" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    "coverImage": coalesce(coverImage.asset->url, coverImageUrl),
    publishedAt,
    author,
    content,
    seoTitle,
    seoDescription
  }`,
};

