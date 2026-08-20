import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col border border-line bg-paper">
      <Link
        href={`/blog/${post.slug}`}
        className="flex h-full flex-col"
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs uppercase tracking-[0.15em] text-stone">
            {formatDate(post.date)} · {post.readMinutes} min read
          </p>
          <h2 className="mt-3 font-serif text-2xl leading-snug text-ink transition-colors group-hover:text-bronze">
            {post.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            {post.description}
          </p>
          <span className="mt-auto pt-5 text-sm font-medium text-ink">
            Read article →
          </span>
        </div>
      </Link>
    </article>
  );
}