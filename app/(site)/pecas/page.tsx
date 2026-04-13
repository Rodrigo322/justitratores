import { PageHero } from "@/components/sections/page-hero";
import { PartsGrid } from "@/components/sections/parts-grid";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getPartCategories, getSiteSettings } from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";
import { toWhatsappLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Peças New Holland | Justi Tratores",
  description:
    "Peças genuínas New Holland em Goiás com rastreabilidade, suporte técnico e agilidade de reposição para manter sua operação agrícola produtiva.",
  path: "/pecas",
  keywords: ["peças New Holland", "peças genuínas agrícolas"],
});

export default async function PecasPage() {
  const [categories, site] = await Promise.all([getPartCategories(), getSiteSettings()]);

  return (
    <>
      <PageHero
        eyebrow="Peças Genuínas"
        title="Durabilidade e desempenho com peças originais New Holland"
        description="Reposição estratégica para reduzir paradas, preservar performance e aumentar a vida útil dos equipamentos agrícolas."
        image={categories[0]?.image}
      />

      <section className="py-20">
        <Container>
          <PartsGrid categories={categories} />

          <div className="mt-8 rounded-3xl border border-white/10 bg-[#07142c] p-7 sm:p-9">
            <h2 className="text-3xl font-semibold text-white">Solicite sua peça com atendimento consultivo</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/75">
              Nossa equipe orienta a aplicação correta por modelo e operação, garantindo compatibilidade, performance e segurança mecânica.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button href={toWhatsappLink(site.whatsapp, "Olá! Quero solicitar peças genuínas New Holland.")}>Solicitar no WhatsApp</Button>
              <Button href="/contato" variant="secondary">
                Pedir orçamento de peças
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

