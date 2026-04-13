import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getAboutPage } from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Sobre a Justi Tratores | Concessionária New Holland",
  description:
    "Conheça a história, missão, visão e estrutura da Justi Tratores, concessionária New Holland em Goiás com foco em alta performance no agro.",
  path: "/sobre",
});

export default async function SobrePage() {
  const about = await getAboutPage();

  return (
    <>
      <PageHero eyebrow="Institucional" title={about.heroTitle} description={about.heroDescription} image={about.structureImage} />

      <section className="py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="space-y-6 text-sm leading-relaxed text-white/75 sm:text-base">
              {about.history.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <Image src={about.structureImage} alt="Estrutura da Justi Tratores" width={1200} height={900} className="h-full w-full object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-3xl border border-white/10 bg-[#07142c] p-7">
              <SectionHeading title="Missão" description={about.mission} />
            </article>
            <article className="rounded-3xl border border-white/10 bg-[#07142c] p-7">
              <SectionHeading title="Visão" description={about.vision} />
            </article>
            <article className="rounded-3xl border border-white/10 bg-[#07142c] p-7">
              <h2 className="font-heading text-3xl text-white">Valores</h2>
              <ul className="mt-5 space-y-2 text-sm text-white/75">
                {about.values.map((value) => (
                  <li key={value}>• {value}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-[#07142c] p-7">
            <h3 className="text-2xl font-semibold text-white">Equipe e Estrutura</h3>
            <div className="mt-5 grid gap-3 text-sm text-white/75 sm:grid-cols-2">
              {about.teamHighlights.map((item) => (
                <p key={item}>• {item}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

