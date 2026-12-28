import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { TallyForm } from "@/components/order/TallyForm";
import { CTASection } from "@/components/layout/CTASection";

export const metadata: Metadata = {
  title: "Order",
  description:
    "Place your custom order — share your photo, choose charcoal or painting and let the artists bring it to life.",
  alternates: { canonical: "/order" },
  openGraph: {
    title: "Commission a Custom Portrait | Creative Portraits",
    description: "Commission a handmade charcoal portrait or painting from your favorite photo.",
  },
};

export default function OrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start your commission"
        title="Commission Your Portrait"
        description="Fill in the form below with your details and photo. The artists will confirm your order on WhatsApp and send a secure payment link to begin."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Order" }]}
      />

      <section className="py-12 sm:py-16">
        <PageContainer size="md">
          <TallyForm />
        </PageContainer>
      </section>

      <CTASection
        title="Prefer to Talk First?"
        description="Not sure which package to choose? Chat with the artists before placing your order."
      />
    </>
  );
}