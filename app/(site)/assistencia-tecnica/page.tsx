import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getSiteSettings } from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";
import { toWhatsappLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Assistência Técnica New Holland | Justi Tratores",
  description:
    "Assistência técnica New Holland em Goiás com atendimento em oficina e campo, diagnóstico eletrônico, revisão programada e suporte especializado.",
  path: "/assistencia-tecnica",
  keywords: ["assistência técnica New Holland", "manutenção de máquinas agrícolas"],
});

export default async function AssistenciaTecnicaPage() {
  const site = await getSiteSettings();

  return (
    <>
      <PageHero
        eyebrow="Assistência Técnica"
        title="Suporte técnico de confiança para o ritmo da sua safra"
        description="Equipe especializada, peças genuínas e processos de manutenção alinhados ao padrão de fábrica New Holland."
        image="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80"
      />

      <section className="py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-[#07142c] p-7">
              <h2 className="text-2xl font-semibold text-white">Atendimento em campo e oficina</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                Estrutura para resposta rápida com equipes móveis e oficina equipada para intervenções preventivas e corretivas.
              </p>
            </article>
            <article className="rounded-3xl border border-white/10 bg-[#07142c] p-7">
              <h2 className="text-2xl font-semibold text-white">Diagnóstico e planejamento</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                Análise técnica baseada em checklist, histórico de uso e criticidade da operação para reduzir riscos durante a safra.
              </p>
            </article>
          </div>

          <div className="mt-6 rounded-3xl border border-[var(--accent)]/35 bg-[linear-gradient(140deg,#0a1f42,#081734)] p-8">
            <h3 className="text-3xl font-semibold text-white">Agende seu atendimento técnico</h3>
            <p className="mt-4 text-sm text-white/80">Nossa equipe comercial e técnica organiza o melhor plano para manter seu equipamento disponível.</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Button href={toWhatsappLink(site.whatsapp, "Olá! Quero agendar assistência técnica.")}>Agendar no WhatsApp</Button>
              <Button href="/contato" variant="secondary">
                Solicitar orçamento técnico
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

