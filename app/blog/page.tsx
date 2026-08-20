import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on sketching, gifting and choosing the right photo — from the artist’s journal.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Journal"
        description="Notes on sketching, gifting and getting the best result from your photo."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer>
          <BlogGrid posts={blogPosts} />
        </PageContainer>
      </section>
    </>
  );
}