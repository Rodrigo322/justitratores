import { defineField, defineType } from "sanity";

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "Página Sobre",
  type: "document",
  fields: [
    defineField({ name: "heroTitle", title: "Título principal", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heroDescription", title: "Descrição principal", type: "text", rows: 4 }),
    defineField({ name: "history", title: "História", type: "array", of: [{ type: "text" }] }),
    defineField({ name: "mission", title: "Missão", type: "text" }),
    defineField({ name: "vision", title: "Visão", type: "text" }),
    defineField({ name: "values", title: "Valores", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "teamHighlights", title: "Destaques da equipe", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "structureImage", title: "Imagem da estrutura", type: "image", options: { hotspot: true } }),
    defineField({ name: "structureImageUrl", title: "Imagem da estrutura (URL)", type: "url" }),
  ],
  preview: {
    prepare: () => ({ title: "Sobre a Justi Tratores" }),
  },
});

