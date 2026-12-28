"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import type { Artwork } from "@/types";
import { Button } from "@/components/common/Button";
import { orderLikeArtwork, whatsappUrl } from "@/lib/whatsapp";

type ArtworkModalProps = {
  artwork: Artwork;
  onClose: () => void;
};

export function ArtworkModal({ artwork, onClose }: ArtworkModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;

      // Keep keyboard focus inside the popup.
      const items =
        dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!items?.length) return;
      const edge = event.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus();
    };
  }, [handleKeyDown]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
      />
      <div
        className="relative max-h-full w-full max-w-2xl overflow-y-auto rounded-sm bg-cream shadow-lift"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-ink transition-colors hover:text-accent focus-visible:outline-2"
          aria-label="Close artwork preview"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-5 w-5"
          >
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
        <div className="relative h-[60vh] w-full overflow-hidden bg-accent-light">
          <Image
            src={artwork.image}
            alt={artwork.alt}
            fill
            sizes="(min-width: 1024px) 672px, 100vw"
            className="object-contain"
          />
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-xs uppercase tracking-widest text-accent">
            {artwork.category}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
            {artwork.title}
          </h2>
          {artwork.description ? (
            <p className="mt-2 text-pretty text-muted">{artwork.description}</p>
          ) : null}
          <Button
            href={whatsappUrl(orderLikeArtwork(artwork.title))}
            external
            className="mt-5 w-full sm:w-auto"
            trackEvent="order_click"
            trackParams={{ source: "gallery", artwork: artwork.id }}
          >
            Order Something Like This
          </Button>
        </div>
      </div>
    </div>
  );
}