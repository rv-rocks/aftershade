import type { Metadata } from "next";
import { PricingGrid } from "@/components/pricing/PricingGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/layout/CTASection";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, honest pricing for handmade charcoal portraits and original oil paintings.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | Creative Portraits",
    description: "Simple pricing for handmade charcoal portraits and paintings.",
  },
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Simple pricing"
        title="Pricing & Packages"
        description="Every portrait is handmade, so the price reflects the time, care and materials that go into each piece. Prices below are starting prices — exact quotes are confirmed on WhatsApp."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      />

      <section className="py-12 sm:py-16">
        <PageContainer>
          <PricingGrid />
        </PageContainer>
      </section>

      <section className="border-t border-line bg-white/40">
        <PageContainer className="py-14 text-center sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Not sure which size to pick?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-muted">
            Send us a quick message and we&apos;ll help you choose the right
            size and style for your budget.
          </p>
          <Button
            href={whatsappUrl(whatsappMessages.custom)}
            external
            variant="accent"
            className="mt-6"
            trackEvent="whatsapp_click"
            trackParams={{ source: "pricing" }}
          >
            Ask About a Custom Portrait
          </Button>
        </PageContainer>
      </section>

      <CTASection
        title="Payments Are Simple"
        description="After your order is confirmed, you'll receive a secure Razorpay payment link — pay by UPI, card or net banking."
      />
    </>
  );
}