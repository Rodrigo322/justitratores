import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  getProductBySlug,
  getProductCategories,
  getProducts,
  getRelatedProducts,
  getSiteSettings,
} from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";
import { toWhatsappLink } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return buildMetadata({
      title: "Produto não encontrado | Justi Tratores",
      description: "O produto solicitado não foi encontrado.",
      path: `/produtos/${slug}`,
    });
  }

  return buildMetadata({
    title: product.seoTitle ?? `${product.title} | Justi Tratores`,
    description: product.seoDescription ?? product.excerpt,
    path: `/produtos/${product.slug}`,
    image: product.gallery[0],
  });
}

export default async function ProdutoPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, categories, site] = await Promise.all([getProductBySlug(slug), getProductCategories(), getSiteSettings()]);

  if (!product) notFound();

  const [related] = await Promise.all([getRelatedProducts(product.slug, product.categorySlug)]);
  const category = categories.find((item) => item.slug === product.categorySlug);

  return (
    <>
      <JsonLd
        data={{
          "@type": "Product",
          name: product.title,
          description: product.description,
          category: category?.title,
          brand: { "@type": "Brand", name: "New Holland" },
          image: product.gallery,
        }}
      />

      <section className="border-b border-white/10 pt-32">
        <Container className="py-14 sm:py-18">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{category?.title ?? "Produto"}</p>
          <h1 className="mt-4 max-w-4xl text-balance font-heading text-4xl leading-tight text-white sm:text-6xl">{product.title}</h1>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base">{product.description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={toWhatsappLink(site.whatsapp, `Olá! Quero informações sobre ${product.title}.`)}>Falar no WhatsApp</Button>
            <Button href="/contato" variant="secondary">
              Solicitar orçamento
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-4 lg:grid-cols-3">
            {product.gallery.map((image) => (
              <div key={image} className="relative h-64 overflow-hidden rounded-2xl border border-white/10">
                <Image src={image} alt={product.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-[#07142c] p-7">
              <h2 className="text-2xl font-semibold text-white">Destaques</h2>
              <ul className="mt-5 space-y-3 text-sm text-white/75">
                {product.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
            <article className="rounded-3xl border border-white/10 bg-[#07142c] p-7">
              <h2 className="text-2xl font-semibold text-white">Especificações técnicas</h2>
              <div className="mt-5 divide-y divide-white/10 text-sm text-white/80">
                {product.specifications.map((specification) => (
                  <div key={specification.label} className="flex items-center justify-between gap-4 py-3">
                    <span>{specification.label}</span>
                    <strong className="text-white">{specification.value}</strong>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {related.length > 0 ? (
            <div className="mt-12">
              <h3 className="text-2xl font-semibold text-white">Produtos relacionados</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {related.map((item) => (
                  <Link key={item.slug} href={`/produtos/${item.slug}`} className="rounded-2xl border border-white/10 bg-[#07142c] p-5">
                    <p className="text-lg font-semibold text-white">{item.title}</p>
                    <p className="mt-2 text-sm text-white/70">{item.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}

