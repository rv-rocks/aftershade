import type { Metadata } from "next";
import { faqItems } from "@/data/faq";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/layout/CTASection";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to the most common questions about ordering custom charcoal portraits and paintings, pricing, delivery, payments and more.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ | Creative Portraits",
    description: "Common questions about custom charcoal portrait and painting orders.",
  },
};

export default function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="Questions & answers"
        title="Frequently Asked Questions"
        description="Everything you might want to know before placing your order. Still curious? Just ask on WhatsApp."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <section className="py-12 sm:py-16">
        <PageContainer size="md">
          <FAQAccordion items={faqItems} />
        </PageContainer>
      </section>

      <CTASection
        title="Still Have a Question?"
        description="Message the artists directly and get a personal answer."
      />
    </>
  );
}