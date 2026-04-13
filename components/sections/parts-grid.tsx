import Image from "next/image";
import type { PartCategory } from "@/types/content";

type PartsGridProps = {
  categories: PartCategory[];
};

export function PartsGrid({ categories }: PartsGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {categories.map((category) => (
        <article key={category.slug} className="overflow-hidden rounded-3xl border border-white/10 bg-[#07142d]">
          <div className="relative h-52">
            <Image src={category.image} alt={category.title} fill className="object-cover" sizes="(max-width: 1280px) 50vw, 33vw" />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-white">{category.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{category.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

