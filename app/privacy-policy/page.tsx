import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How the sketch studio collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <PageContainer size="md" className="py-12 sm:py-16">
        <div className="space-y-6 text-muted">
          <p className="text-sm text-muted">
            Last updated: January 2026
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Overview
          </h2>
          <p>
            This privacy policy explains what information is collected when you
            visit this website or place an order, and how that information is
            used. This is a template policy and should be reviewed by the
            artist before going live.
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Information We Collect
          </h2>
          <p>
            When you place an order or send a message, you may share your name,
            email address, phone number and reference photos. Photos are used
            only to create your requested sketch and are not published or shared.
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Payments
          </h2>
          <p>
            Payments are processed by Razorpay. We do not store or handle your
            card details on this website. Payment data is subject to the privacy
            policy of Razorpay.
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Analytics
          </h2>
          <p>
            This website may use Google Analytics to understand how visitors use
            the site. This data is anonymized and used to improve the website.
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Contact
          </h2>
          <p>
            For any privacy questions, contact us at {siteConfig.email}.
          </p>
        </div>
      </PageContainer>
    </>
  );
}