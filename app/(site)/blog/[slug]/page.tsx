import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { getPostBySlug, getPosts } from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils";

type BlogPostProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return buildMetadata({
      title: "Post não encontrado | Justi Tratores",
      description: "O conteúdo solicitado não foi encontrado.",
      path: `/blog/${slug}`,
    });
  }

  return buildMetadata({
    title: post.seoTitle ?? `${post.title} | Blog Justi Tratores`,
    description: post.seoDescription ?? post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
  });
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          author: { "@type": "Person", name: post.author },
          image: post.coverImage,
        }}
      />

      <article className="pt-32">
        <Container className="max-w-4xl py-16">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{formatDate(post.publishedAt)}</p>
          <h1 className="mt-4 text-balance font-heading text-4xl leading-tight text-white sm:text-6xl">{post.title}</h1>
          <p className="mt-6 text-sm text-white/70">Por {post.author}</p>

          <div className="relative mt-8 h-[340px] overflow-hidden rounded-3xl border border-white/10 sm:h-[450px]">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 900px" />
          </div>

          <div className="prose prose-invert mt-10 max-w-none text-white/80">
            {post.content.map((paragraph) => (
              <p key={paragraph} className="mb-5 text-base leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </article>
    </>
  );
}

