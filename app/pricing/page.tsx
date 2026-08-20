import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { PricingGrid } from "@/components/pricing/PricingGrid";
import { CtaSection } from "@/components/common/CtaSection";
import { PageTracker } from "@/components/analytics/PageTracker";
import { whatsappLinks } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent packages for custom pencil portraits — A4, A3 and A2 sizes, couple, family and pet sketches.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing"
        description="Every sketch is custom work, so pricing is based on size and subjects. Choose a package below, or message us for a quote on something different."
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      />
      <PageTracker event="pricing_view" />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer>
          <PricingGrid />
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-stone">
            Prices shown are indicative. Your order is confirmed on WhatsApp,
            after which you receive a secure Razorpay payment link. Payment
            details are handled entirely by Razorpay — we never see your card
            or bank information.
          </p>
        </PageContainer>
      </section>
      <CtaSection
        title="Not sure which package fits?"
        description="Send us your photo and idea on WhatsApp and we’ll suggest the best size and style."
        primary={{
          label: "Start Your Order",
          href: "/order",
          event: "order_click",
          params: { source: "pricing_cta" },
        }}
        secondary={{
          label: "Ask About Pricing",
          href: whatsappLinks.question(),
          external: true,
          event: "whatsapp_click",
          params: { source: "pricing_cta" },
        }}
      />
    </>
  );
}