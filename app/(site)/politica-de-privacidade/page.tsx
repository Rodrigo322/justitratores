import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";

export default function PoliticaPrivacidadePage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Política de Privacidade"
        description="Este site coleta apenas dados informados voluntariamente pelos formulários para retorno comercial e atendimento técnico."
      />

      <section className="py-20">
        <Container className="max-w-4xl">
          <article className="rounded-3xl border border-white/10 bg-[#07142c] p-7 text-sm leading-relaxed text-white/75 sm:p-10">
            <p>
              As informações enviadas por meio dos formulários são utilizadas exclusivamente para contato comercial e suporte solicitado. Não compartilhamos dados pessoais com terceiros fora do fluxo operacional autorizado.
            </p>
            <p className="mt-4">
              Em caso de dúvidas sobre o tratamento de dados, entre em contato com nossa equipe pelo e-mail oficial disponível na página de contato.
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}

