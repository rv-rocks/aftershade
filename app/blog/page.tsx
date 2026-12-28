import type { Metadata } from "next";
import { getAllPosts } from "@/data/blog";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { CTASection } from "@/components/layout/CTASection";
import { BlogGrid } from "@/components/blog/BlogGrid";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides, behind-the-art stories and gift ideas from the sketch studio.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Creative Portraits",
    description: "Guides and stories from the portrait studio.",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHeader
        eyebrow="The journal"
        title="The Blog"
        description="Guides on choosing photos, understanding sketches, gift ideas and a peek behind the art."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="py-12 sm:py-16">
        <PageContainer>
          <BlogGrid posts={posts} />
        </PageContainer>
      </section>

      <CTASection
        title="Like What You See?"
        description="Turn one of your own photos into a keepsake sketch."
      />
    </>
  );
}