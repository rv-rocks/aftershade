import { SectionHeading } from "@/components/common/SectionHeading";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { PageContainer } from "@/components/layout/PageContainer";
import { testimonials } from "@/data/testimonials";

const picks = testimonials.slice(0, 3);

export function TestimonialPreview() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <PageContainer>
        <SectionHeading
          align="center"
          eyebrow="Kind words"
          title="What Customers Say"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {picks.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}