import { PageHero } from "@/components/sections/page-hero";
import { PostGrid } from "@/components/sections/post-grid";
import { Container } from "@/components/ui/container";
import { getPosts } from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Blog | Justi Tratores",
  description:
    "Conteúdos sobre máquinas agrícolas, assistência técnica New Holland, manutenção preventiva, peças e performance operacional no agro.",
  path: "/blog",
  keywords: ["blog agro", "assistência técnica New Holland", "máquinas agrícolas"],
});

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Conteúdo técnico e comercial para decisões mais inteligentes"
        description="Artigos produzidos pela equipe Justi Tratores para apoiar produtores, gestores e operadores em cada etapa da operação agrícola."
        image={posts[0]?.coverImage}
      />

      <section className="py-20">
        <Container>
          <PostGrid posts={posts} />
        </Container>
      </section>
    </>
  );
}

