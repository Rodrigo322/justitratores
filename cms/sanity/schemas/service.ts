import { defineField, defineType } from "sanity";

export const serviceType = defineType({
  name: "service",
  title: "Serviço",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Nome", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "shortDescription", title: "Descrição curta", type: "text", rows: 3 }),
    defineField({ name: "description", title: "Descrição completa", type: "text", rows: 5 }),
    defineField({ name: "bullets", title: "Tópicos", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "image", title: "Imagem", type: "image", options: { hotspot: true } }),
    defineField({ name: "imageUrl", title: "Imagem (URL)", type: "url" }),
    defineField({ name: "featured", title: "Destaque", type: "boolean", initialValue: false }),
  ],
});

