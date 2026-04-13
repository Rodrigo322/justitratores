import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/content";
import { formatDate } from "@/lib/utils";

type PostGridProps = {
  posts: BlogPost[];
};

export function PostGrid({ posts }: PostGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {posts.map((post) => (
        <article key={post.slug} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#07142c]">
          <div className="relative h-52 overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1280px) 50vw, 33vw"
            />
          </div>
          <div className="p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">{formatDate(post.publishedAt)}</p>
            <h3 className="mt-3 text-xl font-semibold text-white">{post.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Ler post
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

