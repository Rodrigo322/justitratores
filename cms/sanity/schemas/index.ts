import { ctaLinkType, navItemType, specificationType, statType } from "@/cms/sanity/schemas/objects";
import { aboutPageType } from "@/cms/sanity/schemas/about-page";
import { blogPostType } from "@/cms/sanity/schemas/blog-post";
import { contactPageType } from "@/cms/sanity/schemas/contact-page";
import { homePageType } from "@/cms/sanity/schemas/home-page";
import { partCategoryType } from "@/cms/sanity/schemas/part-category";
import { productCategoryType } from "@/cms/sanity/schemas/product-category";
import { productType } from "@/cms/sanity/schemas/product";
import { serviceType } from "@/cms/sanity/schemas/service";
import { siteSettingsType } from "@/cms/sanity/schemas/site-settings";

export const schemaTypes = [
  ctaLinkType,
  navItemType,
  statType,
  specificationType,
  siteSettingsType,
  homePageType,
  aboutPageType,
  contactPageType,
  productCategoryType,
  productType,
  serviceType,
  partCategoryType,
  blogPostType,
];

