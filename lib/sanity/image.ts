import imageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";
import { sanityClient } from "@/lib/sanity/client";

export function urlForImage(source: Image) {
  if (!sanityClient) return null;
  const builder = imageUrlBuilder(sanityClient);
  return builder.image(source).auto("format").fit("crop");
}

