import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export function TestimonialPreview() {
  if (testimonials.length === 0) return null;

  const preview = testimonials.slice(0, 3);

  return (
    <section className="border-y border-line bg-white/40 py-16 sm:py-24">
      <PageContainer>
        <SectionHeading
          eyebrow="Kind words"
          title="What Customers Say"
          description="Real people, real memories — shared after receiving their portraits."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {preview.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/testimonials" variant="outline">
            Read More Stories
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}