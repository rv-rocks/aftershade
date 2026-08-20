import { ArtworkCard } from "@/components/artwork/ArtworkCard";
import type { Artwork } from "@/types";

export function ArtworkGrid({
  artworks,
  onSelect,
}: {
  artworks: Artwork[];
  onSelect?: (artwork: Artwork) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {artworks.map((artwork) => (
        <ArtworkCard
          key={artwork.id}
          artwork={artwork}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}