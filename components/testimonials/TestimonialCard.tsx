import { Stars } from "@/components/common/Stars";
import type { Testimonial } from "@/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col border border-line bg-paper p-7">
      <Stars rating={testimonial.rating} />
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/85">
        “{testimonial.review}”
      </blockquote>
      <figcaption className="mt-5 border-t border-line pt-4">
        <p className="font-serif text-lg text-ink">{testimonial.name}</p>
        {testimonial.location && (
          <p className="mt-0.5 text-sm text-stone">{testimonial.location}</p>
        )}
      </figcaption>
    </figure>
  );
}