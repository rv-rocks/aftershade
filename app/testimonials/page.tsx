import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { testimonials } from "@/data/testimonials";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/layout/CTASection";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what customers say about their handmade portrait experience — real people, real memories, real artwork.",
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: "Testimonials | Creative Portraits",
    description: "Real words from happy customers of handmade charcoal portraits and paintings.",
  },
};

export default function TestimonialsPage() {
  if (testimonials.length === 0) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Kind words"
        title="What Customers Say"
        description="We only share genuine reviews from people who received their portraits."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Testimonials" }]}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      <CTASection
        title="Your Story Could Be Next"
        description="Order a sketch and become part of the gallery of happy memories."
      />
    </>
  );
}