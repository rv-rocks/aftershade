import { getFeaturedArtworks } from "@/data/artworks";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ArtworkCard } from "@/components/artwork/ArtworkCard";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export function FeaturedArtwork() {
  const featured = getFeaturedArtworks();

  return (
    <section className="py-16 sm:py-24">
      <PageContainer>
        <SectionHeading
          eyebrow="Featured work"
          title="A Glimpse of Our Portraits & Paintings"
          description="Every portrait and painting is created entirely by hand — each line, shadow and expression shaped from real photographs."
        />
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
          {featured.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button
            href="/gallery"
            variant="outline"
            trackEvent="gallery_view"
            trackParams={{ source: "home" }}
          >
            View Full Gallery
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}