import Image from "next/image";
import type { InstitutionalSection } from "@/types/content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

type InstitutionalBlockProps = {
  content: InstitutionalSection;
};

export function InstitutionalBlock({ content }: InstitutionalBlockProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(10,26,54,0.95),rgba(4,10,20,0.95))] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Institucional</p>
              <h2 className="mt-5 text-balance font-heading text-3xl leading-tight text-white sm:text-4xl">{content.title}</h2>
              <p className="mt-6 text-pretty text-sm leading-relaxed text-white/75 sm:text-base">{content.description}</p>
              <Button href={content.cta.href} className="mt-8">
                {content.cta.label}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src={content.mediaImage}
                alt={content.mediaAlt}
                width={1200}
                height={900}
                className="h-[460px] w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-[rgba(4,13,30,0.78)] p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Showroom digital premium</p>
                <p className="mt-2 text-sm text-white/80">
                  Conteúdo comercial com presença institucional para consolidar autoridade e gerar mais oportunidades.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

