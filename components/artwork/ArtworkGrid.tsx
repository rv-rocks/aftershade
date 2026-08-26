"use client";

import { useState } from "react";
import type { Artwork } from "@/types";
import { ArtworkCard } from "@/components/artwork/ArtworkCard";
import { CategoryFilter } from "@/components/artwork/CategoryFilter";
import { ArtworkModal } from "@/components/artwork/ArtworkModal";

type ArtworkGridProps = {
  artworks: Artwork[];
  categories: { id: string; label: string }[];
  initialCategory?: string;
};

export function ArtworkGrid({
  artworks,
  categories,
  initialCategory = "all",
}: ArtworkGridProps) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selected, setSelected] = useState<Artwork | null>(null);

  const visible = artworks.filter(
    (artwork) =>
      activeCategory === "all" || artwork.category === activeCategory
  );

  return (
    <div>
      <CategoryFilter
        categories={categories}
        active={activeCategory}
        onChange={setActiveCategory}
      />

      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-3">
        {visible.map((artwork) => (
          <ArtworkCard
            key={artwork.id}
            artwork={artwork}
            onSelect={setSelected}
          />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-16 text-center text-muted">
          No artwork in this category yet.
        </p>
      ) : null}

      {selected ? (
        <ArtworkModal artwork={selected} onClose={() => setSelected(null)} />
      ) : null}
    </div>
  );
}