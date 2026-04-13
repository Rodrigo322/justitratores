import type { FinalCtaSection } from "@/types/content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

type FinalCtaProps = {
  content: FinalCtaSection;
};

export function FinalCta({ content }: FinalCtaProps) {
  return (
    <section className="pb-24 pt-12">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-[var(--accent)]/35 bg-[linear-gradient(145deg,#0a1f42,#07152d)] p-8 text-center sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Alta performance no agro</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-balance font-heading text-3xl leading-tight text-white sm:text-5xl">{content.title}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-white/80 sm:text-base">{content.description}</p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button href={content.primaryCta.href}>{content.primaryCta.label}</Button>
              <Button href={content.secondaryCta.href} variant="secondary">
                {content.secondaryCta.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

