import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { CtaSection } from "@/components/common/CtaSection";
import { testimonials } from "@/data/testimonials";
import { whatsappLinks } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What customers say about their handmade portrait sketches — reviews, ratings and finished work.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Testimonials"
        description="Kind words from customers who received their sketches."
        crumbs={[{ label: "Home", href: "/" }, { label: "Testimonials" }]}
      />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        </PageContainer>
      </section>
      <CtaSection
        title="Your memory could be next"
        description="Order a sketch and be the one writing the review."
        primary={{
          label: "Order Your Sketch",
          href: "/order",
          event: "order_click",
          params: { source: "testimonials_cta" },
        }}
        secondary={{
          label: "Ask a Question",
          href: whatsappLinks.question(),
          external: true,
          event: "whatsapp_click",
          params: { source: "testimonials_cta" },
        }}
      />
    </>
  );
}