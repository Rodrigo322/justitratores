import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { ProductGrid } from "@/components/sections/product-grid";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getProductCategories, getProducts } from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";

type ProductsPageProps = {
  searchParams: Promise<{ categoria?: string }>;
};

export const metadata = buildMetadata({
  title: "Produtos New Holland | Justi Tratores",
  description:
    "Veja tratores, colheitadeiras, plantadeiras, pulverizadores e soluções New Holland com atendimento comercial da Justi Tratores em Goiás.",
  path: "/produtos",
  keywords: ["tratores New Holland", "máquinas agrícolas", "concessionária agrícola"],
});

export default async function ProdutosPage({ searchParams }: ProductsPageProps) {
  const [{ categoria }, categories, products] = await Promise.all([searchParams, getProductCategories(), getProducts()]);

  const filteredProducts = categoria ? products.filter((item) => item.categorySlug === categoria) : products;

  return (
    <>
      <PageHero
        eyebrow="Portfólio"
        title="Produtos New Holland para cada etapa da operação"
        description="Seleção completa de máquinas agrícolas com orientação técnica e comercial para decisões mais seguras no campo."
        image={categories[0]?.image}
      />

      <section className="py-20">
        <Container>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Button href="/produtos" variant={!categoria ? "primary" : "secondary"}>
              Todos
            </Button>
            {categories.map((item) => (
              <Button
                key={item.slug}
                href={`/produtos?categoria=${item.slug}`}
                variant={categoria === item.slug ? "primary" : "secondary"}
              >
                {item.title}
              </Button>
            ))}
          </div>

          <ProductGrid products={filteredProducts} categories={categories} />

          <div className="mt-10 rounded-3xl border border-white/10 bg-[#07142c] p-7">
            <h2 className="text-2xl font-semibold text-white">Explore por categoria</h2>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-white/80">
              {categories.map((item) => (
                <Link
                  key={item.slug}
                  href={`/produtos/categorias/${item.slug}`}
                  className="rounded-full border border-white/20 px-4 py-2 transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

