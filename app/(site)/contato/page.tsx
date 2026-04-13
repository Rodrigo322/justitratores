import { ContactForm } from "@/features/forms/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getContactPage, getSiteSettings } from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";
import { toWhatsappLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Contato e Orçamento | Justi Tratores",
  description:
    "Entre em contato com a Justi Tratores para orçamento de tratores New Holland, assistência técnica, peças e suporte comercial em Goiás.",
  path: "/contato",
  keywords: ["orçamento New Holland", "contato concessionária agrícola"],
});

export default async function ContatoPage() {
  const [contact, site] = await Promise.all([getContactPage(), getSiteSettings()]);

  return (
    <>
      <PageHero eyebrow="Contato" title={contact.title} description={contact.description} image="/images/showroom/reference-home.png" />

      <section className="py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <article className="rounded-3xl border border-white/10 bg-[#07142c] p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-white">Solicitar orçamento</h2>
              <p className="mt-3 text-sm text-white/70">{contact.budgetCta}</p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </article>

            <aside className="space-y-6">
              <article className="rounded-3xl border border-white/10 bg-[#07142c] p-6">
                <h3 className="text-xl font-semibold text-white">Canais de atendimento</h3>
                <ul className="mt-5 space-y-3 text-sm text-white/80">
                  <li>WhatsApp: +{contact.whatsapp}</li>
                  <li>Telefone: {contact.phone}</li>
                  <li>E-mail: {contact.email}</li>
                  <li>Endereço: {contact.address}</li>
                  <li>
                    {contact.city} - {contact.state}
                  </li>
                  <li>{contact.openingHours}</li>
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={toWhatsappLink(site.whatsapp, "Olá! Vim pelo site e quero um orçamento.")}>WhatsApp</Button>
                  <Button href={`mailto:${contact.email}`} variant="secondary">
                    Enviar e-mail
                  </Button>
                </div>
              </article>

              <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#07142c]">
                <div className="h-72 w-full">
                  <iframe
                    title="Mapa da Justi Tratores"
                    src={contact.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </article>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

