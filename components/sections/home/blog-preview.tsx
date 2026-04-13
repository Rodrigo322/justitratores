import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/content";
import { formatDate } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

type BlogPreviewProps = {
  posts: BlogPost[];
};

export function BlogPreview({ posts }: BlogPreviewProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Conteúdo"
            title="Insights para decisões técnicas no agronegócio"
            description="Artigos sobre tratores New Holland, assistência técnica, manutenção preventiva e gestão de frota agrícola."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.08}>
              <article className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-[#06142c]">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/55">{formatDate(post.publishedAt)}</p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{post.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                    Ler artigo
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

