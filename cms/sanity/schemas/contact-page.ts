import { defineField, defineType } from "sanity";

export const contactPageType = defineType({
  name: "contactPage",
  title: "Página de Contato",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string" }),
    defineField({ name: "description", title: "Descrição", type: "text" }),
    defineField({ name: "whatsapp", title: "WhatsApp", type: "string" }),
    defineField({ name: "phone", title: "Telefone", type: "string" }),
    defineField({ name: "email", title: "E-mail", type: "string" }),
    defineField({ name: "address", title: "Endereço", type: "string" }),
    defineField({ name: "city", title: "Cidade", type: "string" }),
    defineField({ name: "state", title: "Estado", type: "string" }),
    defineField({ name: "openingHours", title: "Horário de atendimento", type: "string" }),
    defineField({ name: "mapEmbedUrl", title: "URL do mapa incorporado", type: "url" }),
    defineField({ name: "budgetCta", title: "Texto de CTA de orçamento", type: "string" }),
  ],
  preview: {
    prepare: () => ({ title: "Contato" }),
  },
});

