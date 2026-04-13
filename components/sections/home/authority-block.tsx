import type { AuthoritySection } from "@/types/content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

type AuthorityBlockProps = {
  content: AuthoritySection;
};

export function AuthorityBlock({ content }: AuthorityBlockProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading title={content.title} description={content.description} eyebrow="Autoridade" />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08} y={16}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="font-heading text-3xl text-[var(--accent)]">{stat.value}</p>
                <p className="mt-2 text-sm font-semibold text-white">{stat.label}</p>
                <p className="mt-2 text-xs text-white/65">{stat.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {content.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.13em] text-white/80"
            >
              {badge}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}

