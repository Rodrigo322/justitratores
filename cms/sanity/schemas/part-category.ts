import { defineField, defineType } from "sanity";

export const partCategoryType = defineType({
  name: "partCategory",
  title: "Categoria de Peça",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Nome", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Descrição", type: "text", rows: 4 }),
    defineField({ name: "image", title: "Imagem", type: "image", options: { hotspot: true } }),
    defineField({ name: "imageUrl", title: "Imagem (URL)", type: "url" }),
  ],
});

