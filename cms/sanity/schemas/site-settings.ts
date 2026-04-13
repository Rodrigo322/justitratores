import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Configurações do Site",
  type: "document",
  fields: [
    defineField({ name: "siteName", title: "Nome do site", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "legalName", title: "Razão social", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "tagline", title: "Tagline", type: "text", rows: 3 }),
    defineField({ name: "seoDefaultTitle", title: "SEO título padrão", type: "string" }),
    defineField({ name: "seoDefaultDescription", title: "SEO descrição padrão", type: "text", rows: 3 }),
    defineField({ name: "whatsapp", title: "WhatsApp", type: "string" }),
    defineField({ name: "phone", title: "Telefone", type: "string" }),
    defineField({ name: "email", title: "E-mail", type: "string" }),
    defineField({ name: "address", title: "Endereço", type: "string" }),
    defineField({ name: "city", title: "Cidade", type: "string" }),
    defineField({ name: "state", title: "Estado", type: "string" }),
    defineField({ name: "openingHours", title: "Horário", type: "string" }),
    defineField({ name: "latitude", title: "Latitude", type: "string" }),
    defineField({ name: "longitude", title: "Longitude", type: "string" }),
    defineField({ name: "logoText", title: "Texto da logo", type: "string" }),
    defineField({ name: "navItems", title: "Navegação", type: "array", of: [{ type: "navItem" }] }),
    defineField({ name: "footerLinks", title: "Links do rodapé", type: "array", of: [{ type: "navItem" }] }),
    defineField({ name: "socialLinks", title: "Redes sociais", type: "array", of: [{ type: "navItem" }] }),
  ],
  preview: {
    prepare: () => ({ title: "Configurações do Site" }),
  },
});

