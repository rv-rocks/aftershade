import Image from "next/image";
import { artworkCategories } from "@/data/artworks";
import type { Artwork } from "@/types";

function categoryLabel(category: Artwork["category"]): string {
  return (
    artworkCategories.find((c) => c.id === category)?.label ?? category
  );
}

export function ArtworkCard({
  artwork,
  onSelect,
}: {
  artwork: Artwork;
  onSelect?: (artwork: Artwork) => void;
}) {
  const content = (
    <>
      <div className="relative aspect-[4/5] overflow-hidden border border-line bg-sand">
        <Image
          src={artwork.image}
          alt={artwork.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {onSelect && (
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center bg-ink/85 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-transform duration-300 group-hover:translate-y-0">
            View sketch
          </span>
        )}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="font-serif text-lg leading-snug text-ink">
          {artwork.title}
        </h3>
        <span className="shrink-0 text-[11px] uppercase tracking-[0.15em] text-stone">
          {categoryLabel(artwork.category)}
        </span>
      </div>
    </>
  );

  if (onSelect) {
    return (
      <figure className="group">
        <button
          type="button"
          onClick={() => onSelect(artwork)}
          className="block w-full text-left"
          aria-label={`View ${artwork.title}`}
        >
          {content}
        </button>
      </figure>
    );
  }

  return <figure className="group">{content}</figure>;
}