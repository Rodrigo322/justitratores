import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { ProductGrid } from "@/components/sections/product-grid";
import { Container } from "@/components/ui/container";
import {
  getProductCategories,
  getProductCategoryBySlug,
  getProductsByCategory,
} from "@/lib/content/repository";
import { buildMetadata } from "@/lib/seo/metadata";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const categories = await getProductCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getProductCategoryBySlug(slug);

  if (!category) {
    return buildMetadata({
      title: "Categoria não encontrada | Justi Tratores",
      description: "A categoria solicitada não foi encontrada.",
      path: `/produtos/categorias/${slug}`,
    });
  }

  return buildMetadata({
    title: `${category.title} New Holland | Justi Tratores`,
    description: category.description,
    path: `/produtos/categorias/${category.slug}`,
    image: category.image,
  });
}

export default async function CategoriaProdutoPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, products, categories] = await Promise.all([
    getProductCategoryBySlug(slug),
    getProductsByCategory(slug),
    getProductCategories(),
  ]);

  if (!category) notFound();

  return (
    <>
      <PageHero eyebrow="Categoria de produto" title={category.title} description={category.description} image={category.image} />

      <section className="py-20">
        <Container>
          <ProductGrid products={products} categories={categories} />
        </Container>
      </section>
    </>
  );
}

