"use client";

import { useMemo, useState } from "react";
import { artworkCategories, artworks } from "@/data/artworks";
import type { Artwork, ArtworkCategoryFilter } from "@/types";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import { ArtworkModal } from "@/components/artwork/ArtworkModal";
import { CategoryFilter } from "@/components/artwork/CategoryFilter";

export function GalleryClient() {
  const [filter, setFilter] = useState<ArtworkCategoryFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? artworks
        : artworks.filter((artwork) => artwork.category === filter),
    [filter],
  );

  const selectedIndex = visible.findIndex(
    (artwork) => artwork.id === selectedId,
  );
  const selected: Artwork | null =
    selectedIndex >= 0 ? visible[selectedIndex] : null;

  return (
    <div>
      <CategoryFilter
        categories={artworkCategories}
        active={filter}
        onChange={(category) => {
          setFilter(category);
          setSelectedId(null);
        }}
      />
      <div className="mt-8">
        <ArtworkGrid artworks={visible} onSelect={(artwork) => setSelectedId(artwork.id)} />
      </div>
      {selected && (
        <ArtworkModal
          artwork={selected}
          onClose={() => setSelectedId(null)}
          onPrev={
            selectedIndex > 0
              ? () => setSelectedId(visible[selectedIndex - 1].id)
              : undefined
          }
          onNext={
            selectedIndex < visible.length - 1
              ? () => setSelectedId(visible[selectedIndex + 1].id)
              : undefined
          }
        />
      )}
    </div>
  );
}