import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CtaSection } from "@/components/common/CtaSection";
import { BlogCard } from "@/components/blog/BlogCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPosts } from "@/data/blog";
import { site } from "@/data/site";
import { formatDate } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      images: [{ url: post.image, width: 1600, height: 900, alt: post.imageAlt }],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: `${site.siteUrl}${post.image}`,
    author: { "@type": "Person", name: site.artistName },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <article>
        <header className="border-b border-line bg-paper">
          <PageContainer className="py-12 md:py-16">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: post.title },
              ]}
            />
            <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-xs uppercase tracking-[0.15em] text-stone">
              {formatDate(post.date)} · {post.readMinutes} min read
            </p>
          </PageContainer>
        </header>
        <PageContainer className="py-10 md:py-14">
          <div className="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden border border-line">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          <div className="mx-auto mt-10 max-w-3xl space-y-6">
            {post.content.map((section, index) => {
              if (section.type === "heading") {
                return (
                  <h2
                    key={index}
                    className="pt-4 font-serif text-2xl text-ink md:text-3xl"
                  >
                    {section.text}
                  </h2>
                );
              }
              if (section.type === "list") {
                return (
                  <ul
                    key={index}
                    className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/85 marker:text-bronze"
                  >
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p
                  key={index}
                  className="text-[15px] leading-relaxed text-ink/85"
                >
                  {section.text}
                </p>
              );
            })}
          </div>
          <JsonLd data={articleSchema} />
        </PageContainer>
      </article>
      <section className="border-t border-line bg-cream py-12 md:py-16">
        <PageContainer>
          <h2 className="font-serif text-2xl text-ink">Keep reading</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </PageContainer>
      </section>
      <CtaSection
        title="Ready to order your own sketch?"
        description="From photo to keepsake in a few simple steps."
        primary={{
          label: "Order Your Sketch",
          href: "/order",
          event: "order_click",
          params: { source: "blog_cta" },
        }}
        secondary={{ label: "View Gallery", href: "/gallery" }}
      />
    </>
  );
}