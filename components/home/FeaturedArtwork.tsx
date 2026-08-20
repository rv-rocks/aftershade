import { Button } from "@/components/common/Button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import { PageContainer } from "@/components/layout/PageContainer";
import { artworks } from "@/data/artworks";

const featured = artworks.filter((artwork) => artwork.featured).slice(0, 6);

export function FeaturedArtwork() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <PageContainer>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="The gallery"
            title="Featured Sketches"
            description="A selection of recent work — portraits, couples, families and pets, each drawn entirely by hand."
          />
          <Button href="/gallery" variant="secondary" className="shrink-0">
            View Full Gallery
          </Button>
        </div>
        <div className="mt-10">
          <ArtworkGrid artworks={featured} />
        </div>
      </PageContainer>
    </section>
  );
}