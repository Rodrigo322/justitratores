import { defineField, defineType } from "sanity";

export const blogPostType = defineType({
  name: "blogPost",
  title: "Post do Blog",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", title: "Resumo", type: "text", rows: 4 }),
    defineField({ name: "coverImage", title: "Imagem de capa", type: "image", options: { hotspot: true } }),
    defineField({ name: "coverImageUrl", title: "Imagem de capa (URL)", type: "url" }),
    defineField({ name: "publishedAt", title: "Data de publicação", type: "datetime" }),
    defineField({ name: "author", title: "Autor", type: "string" }),
    defineField({ name: "content", title: "Conteúdo (parágrafos)", type: "array", of: [{ type: "text" }] }),
    defineField({ name: "seoTitle", title: "SEO título", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO descrição", type: "text", rows: 3 }),
  ],
});

