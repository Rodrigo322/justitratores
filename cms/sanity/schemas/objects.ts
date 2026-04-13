import { defineField, defineType } from "sanity";

export const ctaLinkType = defineType({
  name: "ctaLink",
  title: "CTA Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Texto", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "href", title: "URL", type: "string", validation: (rule) => rule.required() }),
  ],
});

export const navItemType = defineType({
  name: "navItem",
  title: "Item de Navegação",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Rótulo", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "href", title: "Link", type: "string", validation: (rule) => rule.required() }),
  ],
});

export const statType = defineType({
  name: "statItem",
  title: "Indicador",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Rótulo", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "value", title: "Valor", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Descrição", type: "string" }),
  ],
});

export const specificationType = defineType({
  name: "specification",
  title: "Especificação",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Rótulo", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "value", title: "Valor", type: "string", validation: (rule) => rule.required() }),
  ],
});

