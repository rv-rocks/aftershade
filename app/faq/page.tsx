import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { Button } from "@/components/common/Button";
import { CtaSection } from "@/components/common/CtaSection";
import { faqs } from "@/data/faq";
import { whatsappLinks } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about ordering custom pencil sketches — photos, delivery, payment, packaging and more.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        description="Everything you need to know before ordering a custom sketch."
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer size="narrow">
          <FAQAccordion items={faqs} />
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/order">Order Your Sketch</Button>
            <Button
              href={whatsappLinks.question()}
              external
              variant="secondary"
            >
              Ask on WhatsApp
            </Button>
          </div>
        </PageContainer>
      </section>
      <CtaSection
        title="Still have a question?"
        description="Message us directly — we reply quickly."
        primary={{
          label: "Chat on WhatsApp",
          href: whatsappLinks.chat(),
          external: true,
          event: "whatsapp_click",
          params: { source: "faq_cta" },
        }}
        secondary={{ label: "Contact Page", href: "/contact" }}
      />
    </>
  );
}