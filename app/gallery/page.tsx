import type { Metadata } from "next";
import { artworks, categories } from "@/data/artworks";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/layout/CTASection";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse handmade black and white charcoal portraits and original oil paintings from Creative Portraits.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Creative Portraits",
    description:
      "Handmade charcoal portraits and original oil paintings made in India.",
  },
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "all" } = await searchParams;

  return (
    <>
      <PageHeader
        eyebrow="The portfolio"
        title="Gallery"
        description="A glimpse of our portraits and paintings. Click any artwork to view it up close."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <section className="py-12 sm:py-16">
        <ArtworkGrid
          artworks={artworks}
          categories={categories}
          initialCategory={category}
        />
      </section>
      <CTASection
        title="Have a Photo in Mind?"
        description="Send it over and get a one-of-a-kind portrait or painting of your own."
      />
    </>
  );
}