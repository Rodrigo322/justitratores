import Image from "next/image";
import { Container } from "@/components/ui/container";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_14%_6%,rgba(245,169,0,0.26),transparent_32%),linear-gradient(130deg,#06132a,#050d1d)]" />
      {image ? (
        <div className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-full w-[46%] opacity-35 lg:block">
          <Image src={image} alt="Imagem institucional" fill className="object-cover" sizes="46vw" />
        </div>
      ) : null}
      <Container className="py-20 sm:py-24">
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">{eyebrow}</p> : null}
        <h1 className="mt-5 max-w-3xl text-balance font-heading text-4xl leading-tight text-white sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/75">{description}</p>
      </Container>
    </section>
  );
}

