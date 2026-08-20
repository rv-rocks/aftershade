import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { GalleryClient } from "@/components/artwork/GalleryClient";
import { PageTracker } from "@/components/analytics/PageTracker";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse handmade pencil portraits, couple sketches, family sketches, pet portraits and color sketches.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        description="A selection of sketches drawn by hand — portraits, couples, families, pets and more. Each piece starts as a photograph and ends as a keepsake."
        crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <PageTracker event="gallery_view" />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer>
          <GalleryClient />
        </PageContainer>
      </section>
    </>
  );
}