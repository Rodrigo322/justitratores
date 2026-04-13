import Image from "next/image";
import Link from "next/link";
import type { Product, ProductCategory } from "@/types/content";

type ProductGridProps = {
  products: Product[];
  categories: ProductCategory[];
};

export function ProductGrid({ products, categories }: ProductGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => {
        const category = categories.find((item) => item.slug === product.categorySlug);
        const image = product.gallery[0] ?? category?.image ?? "/images/showroom/reference-home.png";

        return (
          <article key={product.slug} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#07142c]">
            <div className="relative h-56 overflow-hidden">
              <Image
                src={image}
                alt={product.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1280px) 50vw, 33vw"
              />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{category?.title ?? "Linha New Holland"}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{product.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/70">{product.excerpt}</p>
              <Link
                href={`/produtos/${product.slug}`}
                className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 group-hover:text-[var(--accent)]"
              >
                Ver produto
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

