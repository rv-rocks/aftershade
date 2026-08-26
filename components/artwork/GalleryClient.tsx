import { artworks, categories } from "@/data/artworks";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";

export function GalleryClient() {
  return <ArtworkGrid artworks={artworks} categories={categories} />;
}
