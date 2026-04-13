import Image from "next/image";
import type { BrandSection } from "@/types/content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

type BrandBlockProps = {
  content: BrandSection;
};

export function BrandBlock({ content }: BrandBlockProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#06142b]">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
              <div className="p-8 sm:p-10 lg:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Marca New Holland</p>
                <h2 className="mt-4 text-balance font-heading text-3xl leading-tight text-white sm:text-4xl">{content.title}</h2>
                <p className="mt-5 text-pretty text-sm leading-relaxed text-white/75 sm:text-base">{content.description}</p>
                <Button href={content.cta.href} className="mt-8">
                  {content.cta.label}
                </Button>
              </div>

              <div className="relative h-[300px] lg:h-full lg:min-h-[360px]">
                <Image src={content.image} alt="Lavoura com máquinas agrícolas" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

