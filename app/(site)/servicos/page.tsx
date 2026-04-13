import { PageHero } from "@/components/sections/page-hero";
import { ServiceList } from "@/components/sections/service-list";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getServices, getSiteSettings } from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";
import { toWhatsappLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Serviços | Justi Tratores",
  description:
    "Assistência técnica New Holland, manutenção preventiva, revisões programadas, suporte especializado e peças genuínas para o agro em Goiás.",
  path: "/servicos",
});

export default async function ServicosPage() {
  const [services, site] = await Promise.all([getServices(), getSiteSettings()]);

  return (
    <>
      <PageHero
        eyebrow="Pós-venda"
        title="Serviços técnicos para máxima disponibilidade operacional"
        description="Atendimento consultivo para manter máquinas agrícolas em alta performance, com planejamento preventivo e resposta ágil em campo."
        image={services[0]?.image}
      />

      <section className="py-20">
        <Container>
          <ServiceList services={services} />

          <div className="mt-8 rounded-3xl border border-white/10 bg-[#07142c] p-7 sm:p-9">
            <h2 className="text-3xl font-semibold text-white">Precisa de atendimento imediato?</h2>
            <p className="mt-4 text-sm text-white/75">
              Nossa equipe técnica está pronta para orientar e organizar a melhor solução para sua operação agrícola.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button href={toWhatsappLink(site.whatsapp, "Olá! Preciso de assistência técnica para minha máquina.")}>Falar no WhatsApp</Button>
              <Button href="/contato" variant="secondary">
                Solicitar atendimento
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

