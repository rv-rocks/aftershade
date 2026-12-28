import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/data/blog";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/layout/CTASection";
import { BlogCard } from "@/components/blog/BlogCard";
import { Divider } from "@/components/common/Divider";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);

  return (
    <>
      <PageContainer size="md" className="py-12 sm:py-16">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />
        <div className="mt-8">
          <p className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-muted">
            <span>{post.category}</span>
            <span aria-hidden="true" className="text-line">·</span>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span aria-hidden="true" className="text-line">·</span>
            <span>{post.readingTime}</span>
          </p>
          <h1 className="mt-4 text-balance font-display text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
            {post.excerpt}
          </p>
        </div>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-sm bg-accent-light shadow-soft">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            style={{ objectPosition: post.imagePosition }}
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-6">
          {post.content.map((block, index) => {
            switch (block.type) {
              case "h2":
                return (
                  <h2
                    key={index}
                    className="pt-2 font-display text-2xl font-semibold text-ink sm:text-3xl"
                  >
                    {block.text}
                  </h2>
                );
              case "ul":
                return (
                  <ul key={index} className="space-y-2.5 text-muted">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-0.5 text-accent">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              default:
                return (
                  <p key={index} className="text-pretty leading-relaxed text-muted">
                    {block.text}
                  </p>
                );
            }
          })}
        </div>

        <Divider className="my-12" />

        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Continue Reading
          </h2>
          <div className="mt-6 grid gap-10 sm:grid-cols-2">
            {related.map((relatedPost) => (
              <BlogCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </div>
      </PageContainer>

      <CTASection
        title="Your Memories Deserve to Be Drawn"
        description="Send a photo and let the artist turn it into a sketch you'll keep forever."
      />
    </>
  );
}