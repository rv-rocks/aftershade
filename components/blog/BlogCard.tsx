import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types";
import { cn } from "@/lib/utils";

type BlogCardProps = {
  post: BlogPost;
  className?: string;
};

export function BlogCard({ post, className }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn("group block", className)}
      aria-label={post.title}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-accent-light shadow-soft">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          style={{ objectPosition: post.imagePosition }}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4">
        <p className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted">
          <span>{post.category}</span>
          <span aria-hidden="true" className="text-line">·</span>
          <time dateTime={post.date}>{post.readingTime}</time>
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
      </div>
    </Link>
  );
}