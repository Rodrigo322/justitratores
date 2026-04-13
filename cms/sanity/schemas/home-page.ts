import { defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Página Home",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      fields: [
        defineField({ name: "kicker", title: "Kicker", type: "string" }),
        defineField({ name: "title", title: "Título", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "highlightedText", title: "Texto destacado", type: "string" }),
        defineField({ name: "subtitle", title: "Subtítulo", type: "text", rows: 4 }),
        defineField({ name: "backgroundImage", title: "Imagem de fundo", type: "image", options: { hotspot: true } }),
        defineField({ name: "backgroundImageUrl", title: "Imagem de fundo (URL)", type: "url" }),
        defineField({ name: "primaryCta", title: "CTA primária", type: "ctaLink" }),
        defineField({ name: "secondaryCta", title: "CTA secundária", type: "ctaLink" }),
      ],
    }),
    defineField({
      name: "institutional",
      title: "Seção institucional",
      type: "object",
      fields: [
        defineField({ name: "title", title: "Título", type: "string" }),
        defineField({ name: "description", title: "Descrição", type: "text", rows: 4 }),
        defineField({ name: "mediaImage", title: "Imagem", type: "image", options: { hotspot: true } }),
        defineField({ name: "mediaImageUrl", title: "Imagem (URL)", type: "url" }),
        defineField({ name: "mediaAlt", title: "Texto alternativo", type: "string" }),
        defineField({ name: "cta", title: "CTA", type: "ctaLink" }),
      ],
    }),
    defineField({
      name: "authority",
      title: "Autoridade",
      type: "object",
      fields: [
        defineField({ name: "title", title: "Título", type: "string" }),
        defineField({ name: "description", title: "Descrição", type: "text", rows: 4 }),
        defineField({ name: "stats", title: "Indicadores", type: "array", of: [{ type: "statItem" }] }),
        defineField({ name: "badges", title: "Selos", type: "array", of: [{ type: "string" }] }),
      ],
    }),
    defineField({
      name: "brand",
      title: "Marca New Holland",
      type: "object",
      fields: [
        defineField({ name: "title", title: "Título", type: "string" }),
        defineField({ name: "description", title: "Descrição", type: "text", rows: 4 }),
        defineField({ name: "image", title: "Imagem", type: "image", options: { hotspot: true } }),
        defineField({ name: "imageUrl", title: "Imagem (URL)", type: "url" }),
        defineField({ name: "cta", title: "CTA", type: "ctaLink" }),
      ],
    }),
    defineField({
      name: "finalCta",
      title: "CTA final",
      type: "object",
      fields: [
        defineField({ name: "title", title: "Título", type: "string" }),
        defineField({ name: "description", title: "Descrição", type: "text", rows: 4 }),
        defineField({ name: "primaryCta", title: "CTA primária", type: "ctaLink" }),
        defineField({ name: "secondaryCta", title: "CTA secundária", type: "ctaLink" }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Home" }),
  },
});

