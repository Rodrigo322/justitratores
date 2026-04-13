import Link from "next/link";
import type { Service } from "@/types/content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

type ServicesHighlightProps = {
  services: Service[];
};

export function ServicesHighlight({ services }: ServicesHighlightProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,#061328,#081f3f)] p-7 sm:p-10">
            <SectionHeading
              eyebrow="Excelência técnica"
              title="Serviços para manter sua operação sempre em movimento"
              description="Assistência técnica New Holland, manutenção, revisões, peças genuínas e suporte especializado com foco em disponibilidade mecânica."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {services.slice(0, 4).map((service, index) => (
                <Reveal key={service.slug} delay={index * 0.08} y={20}>
                  <article className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/70 hover:bg-white/[0.06]">
                    <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{service.shortDescription}</p>
                    <ul className="mt-4 space-y-2 text-sm text-white/70">
                      {service.bullets.slice(0, 2).map((bullet) => (
                        <li key={bullet}>• {bullet}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>

            <Link
              href="/servicos"
              className="mt-8 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
            >
              Ver todos os serviços
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

