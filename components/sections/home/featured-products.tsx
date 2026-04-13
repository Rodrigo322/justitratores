import Image from "next/image";
import Link from "next/link";
import type { Product, ProductCategory } from "@/types/content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

type FeaturedProductsProps = {
  products: Product[];
  categories: ProductCategory[];
};

export function FeaturedProducts({ products, categories }: FeaturedProductsProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Digital Showroom"
            title="Máquinas com tecnologia embarcada para alta produtividade"
            description="Seleção estratégica da linha New Holland para diferentes realidades operacionais, com suporte consultivo da Justi Tratores."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {products.slice(0, 3).map((product, index) => {
            const category = categories.find((item) => item.slug === product.categorySlug);
            const image = product.gallery[0] ?? category?.image ?? "/images/showroom/reference-home.png";
            const wide = index === 0;

            return (
              <Reveal key={product.slug} delay={index * 0.08} className={wide ? "lg:col-span-7" : "lg:col-span-5"}>
                <Link
                  href={`/produtos/${product.slug}`}
                  className="group block h-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#071832]"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={image}
                      alt={product.title}
                      width={1200}
                      height={900}
                      className="h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#031022] via-transparent to-transparent" />
                  </div>
                  <div className="p-7">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{category?.title ?? "Linha New Holland"}</p>
                    <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">{product.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-white/70">{product.excerpt}</p>
                    <span className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-white/85 transition-colors duration-300 group-hover:text-[var(--accent)]">
                      Ver detalhes
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

