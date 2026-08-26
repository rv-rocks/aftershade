import Image from "next/image";
import type { Testimonial } from "@/types";
import { cn } from "@/lib/utils";

type TestimonialCardProps = {
  testimonial: Testimonial;
  className?: string;
};

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5 text-accent"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill={index < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1"
          className="h-4 w-4"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <figure
      className={cn(
        "flex flex-col rounded-sm border border-line bg-white/60 p-6 shadow-soft",
        className
      )}
    >
      <Stars rating={testimonial.rating} />
      <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-muted">
        “{testimonial.review}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        {testimonial.artwork ? (
          <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm bg-accent-light">
            <Image
              src={testimonial.artwork}
              alt={testimonial.artworkAlt ?? testimonial.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
        ) : null}
        <div>
          <p className="font-display text-lg font-semibold text-ink">
            {testimonial.name}
          </p>
          {testimonial.location ? (
            <p className="text-xs uppercase tracking-widest text-muted">
              {testimonial.location}
            </p>
          ) : null}
        </div>
      </figcaption>
    </figure>
  );
}