import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(3, "Informe seu nome completo."),
  phone: z.string().min(8, "Informe um telefone válido."),
  email: z.string().email("Informe um e-mail válido."),
  subject: z.string().min(4, "Informe o assunto."),
  message: z.string().min(20, "Descreva sua necessidade com mais detalhes."),
  website: z.string().optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;

