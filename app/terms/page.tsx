import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms and conditions for using this website and ordering custom portraits and paintings.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />

      <PageContainer size="md" className="py-12 sm:py-16">
        <div className="space-y-6 text-muted">
          <p className="text-sm text-muted">
            Last updated: January 2026
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Orders
          </h2>
          <p>
            Orders are confirmed on WhatsApp after reviewing your reference
            photos and chosen size. A non-refundable advance may be required
            before work begins.
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Copyright
          </h2>
          <p>
            The artist retains the copyright to all artwork until full payment
            is received. Once paid in full, you own the physical artwork and
            may display or gift it. The artist may showcase completed work in
            the gallery unless a private commission is requested.
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Revisions & Refunds
          </h2>
          <p>
            Minor adjustments are included before finalization. Refunds are
            considered on a case-by-case basis for cancelled or failed orders.
            For any concerns, contact us at {siteConfig.email}.
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Contact
          </h2>
          <p>
            Questions about these terms can be sent to {siteConfig.email}.
          </p>
        </div>
      </PageContainer>
    </>
  );
}