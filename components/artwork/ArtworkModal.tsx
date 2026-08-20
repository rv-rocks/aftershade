"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { artworkCategories } from "@/data/artworks";
import type { Artwork } from "@/types";

interface ArtworkModalProps {
  artwork: Artwork;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function ArtworkModal({
  artwork,
  onClose,
  onPrev,
  onNext,
}: ArtworkModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          "button, a[href]",
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const label =
    artworkCategories.find((c) => c.id === artwork.category)?.label ??
    artwork.category;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink/80"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="artwork-modal-title"
        className="relative w-full max-w-2xl border border-line bg-cream shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close artwork preview"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-line bg-cream/95 text-ink transition hover:bg-cream"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
          </svg>
        </button>
        <div className="relative aspect-[4/5] bg-paper sm:aspect-[16/10]">
          <Image
            src={artwork.image}
            alt={artwork.alt}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 640px"
            className="object-contain"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line p-5">
          <div>
            <h2
              id="artwork-modal-title"
              className="font-serif text-xl text-ink"
            >
              {artwork.title}
            </h2>
            <p className="mt-1 text-sm text-stone">{label}</p>
          </div>
          <div className="flex gap-2">
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                className="border border-line bg-paper px-4 py-2 text-[13px] font-medium text-ink transition hover:border-ink"
              >
                ← Previous
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                className="border border-line bg-paper px-4 py-2 text-[13px] font-medium text-ink transition hover:border-ink"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}