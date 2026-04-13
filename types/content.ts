export type CtaLink = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type HeroContent = {
  kicker: string;
  title: string;
  highlightedText: string;
  subtitle: string;
  backgroundImage: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
};

export type InstitutionalSection = {
  title: string;
  description: string;
  mediaImage: string;
  mediaAlt: string;
  cta: CtaLink;
};

export type AuthoritySection = {
  title: string;
  description: string;
  stats: Stat[];
  badges: string[];
};

export type BrandSection = {
  title: string;
  description: string;
  image: string;
  cta: CtaLink;
};

export type FinalCtaSection = {
  title: string;
  description: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
};

export type HomePageContent = {
  hero: HeroContent;
  institutional: InstitutionalSection;
  authority: AuthoritySection;
  brand: BrandSection;
  finalCta: FinalCtaSection;
};

export type ProductCategory = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  image: string;
  icon?: string;
  featured?: boolean;
};

export type ProductSpecification = {
  label: string;
  value: string;
};

export type Product = {
  _id: string;
  title: string;
  slug: string;
  categorySlug: string;
  excerpt: string;
  description: string;
  gallery: string[];
  highlights: string[];
  specifications: ProductSpecification[];
  seoTitle?: string;
  seoDescription?: string;
  featured?: boolean;
};

export type Service = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  bullets: string[];
  image: string;
  featured?: boolean;
};

export type PartCategory = {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
};

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  author: string;
  content: string[];
  seoTitle?: string;
  seoDescription?: string;
};

export type AboutContent = {
  heroTitle: string;
  heroDescription: string;
  history: string[];
  mission: string;
  vision: string;
  values: string[];
  teamHighlights: string[];
  structureImage: string;
};

export type ContactContent = {
  title: string;
  description: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  openingHours: string;
  mapEmbedUrl: string;
  budgetCta: string;
};

export type SiteSettings = {
  siteName: string;
  legalName: string;
  tagline: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  openingHours: string;
  latitude: string;
  longitude: string;
  logoText: string;
  navItems: NavItem[];
  footerLinks: NavItem[];
  socialLinks: NavItem[];
};

export type SiteContentBundle = {
  site: SiteSettings;
  home: HomePageContent;
  about: AboutContent;
  contact: ContactContent;
  categories: ProductCategory[];
  products: Product[];
  services: Service[];
  partCategories: PartCategory[];
  posts: BlogPost[];
};

