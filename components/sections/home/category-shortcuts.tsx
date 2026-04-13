import Link from "next/link";
import type { ProductCategory } from "@/types/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

type CategoryShortcutsProps = {
  categories: ProductCategory[];
};

export function CategoryShortcuts({ categories }: CategoryShortcutsProps) {
  return (
    <section id="categorias" className="relative -mt-9 pb-16">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-[#07152f]/90 p-3 shadow-[0_24px_40px_-28px_rgba(0,0,0,0.8)] backdrop-blur md:grid-cols-5 md:gap-4 md:p-4">
            {categories.slice(0, 5).map((item) => (
              <Link
                key={item.slug}
                href={item.slug === "pecas" ? "/pecas" : `/produtos/categorias/${item.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:bg-white/[0.06]"
              >
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/60">{item.shortDescription}</p>
                <span className="mt-3 inline-flex text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  explorar
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

