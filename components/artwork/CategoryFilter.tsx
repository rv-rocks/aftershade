"use client";

import { cn } from "@/lib/utils";
import type { ArtworkCategoryFilter } from "@/types";

interface CategoryFilterProps {
  categories: ReadonlyArray<{
    id: ArtworkCategoryFilter;
    label: string;
  }>;
  active: ArtworkCategoryFilter;
  onChange: (category: ArtworkCategoryFilter) => void;
}

export function CategoryFilter({
  categories,
  active,
  onChange,
}: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter artworks by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          aria-pressed={active === category.id}
          onClick={() => onChange(category.id)}
          className={cn(
            "border px-4 py-2 text-[13px] font-medium tracking-wide transition-colors",
            active === category.id
              ? "border-ink bg-ink text-cream"
              : "border-line bg-paper text-stone hover:border-ink hover:text-ink",
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}