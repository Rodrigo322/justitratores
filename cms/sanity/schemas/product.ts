import { defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "Produto",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Nome do produto", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({
      name: "category",
      title: "Categoria",
      type: "reference",
      to: [{ type: "productCategory" }],
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "excerpt", title: "Resumo", type: "text", rows: 3 }),
    defineField({ name: "description", title: "Descrição", type: "text", rows: 5 }),
    defineField({ name: "gallery", title: "Galeria", type: "array", of: [{ type: "image", options: { hotspot: true } }] }),
    defineField({ name: "highlights", title: "Destaques", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "specifications", title: "Especificações", type: "array", of: [{ type: "specification" }] }),
    defineField({ name: "seoTitle", title: "SEO título", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO descrição", type: "text", rows: 3 }),
    defineField({ name: "featured", title: "Destaque", type: "boolean", initialValue: false }),
  ],
});

