import Image from "next/image";
import type { Artwork } from "@/types";
import { cn } from "@/lib/utils";

type ArtworkCardProps = {
  artwork: Artwork;
  priority?: boolean;
  onSelect?: (artwork: Artwork) => void;
  className?: string;
};

export function ArtworkCard({
  artwork,
  priority = false,
  onSelect,
  className,
}: ArtworkCardProps) {
  const content = (
    <div className={cn("group relative", className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-accent-light shadow-soft">
        <Image
          src={artwork.image}
          alt={artwork.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className={cn(
            "transition-transform duration-500 group-hover:scale-[1.03]",
            artwork.landscape ? "object-contain p-3 sm:p-4" : "object-cover"
          )}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/10"
        />
      </div>
      <div className="mt-4">
        <h3 className="font-display text-xl font-semibold text-ink">
          {artwork.title}
        </h3>
        <p className="mt-0.5 text-xs uppercase tracking-widest text-muted">
          {artwork.category}
        </p>
      </div>
    </div>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(artwork)}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4"
        aria-label={`View ${artwork.title} — ${artwork.category}`}
      >
        {content}
      </button>
    );
  }

  return content;
}