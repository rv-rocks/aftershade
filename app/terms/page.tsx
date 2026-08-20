import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { site } from "@/data/site";

// PLACEHOLDER legal text — have it reviewed for the actual business
// before launch.
export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms and conditions for ordering custom handmade sketches.",
};

const sections = [
  {
    heading: "Custom Artwork Services",
    body: "All sketches are custom, hand-drawn commissions created from photographs you provide. Because each piece is made to order, standard product terms do not apply.",
  },
  {
    heading: "Orders and Confirmation",
    body: "An order is confirmed once your details and photograph are reviewed and a payment link is issued. Delivery timelines shown on the website are estimates; exact timelines are confirmed at the time of order.",
  },
  {
    heading: "Payment",
    body: "Payment terms (including any advance) are confirmed when your order is placed. Payments are processed securely by Razorpay. We do not store your payment details.",
  },
  {
    heading: "Revisions",
    body: "Each order includes a digital preview before finalisation, where small adjustments can be requested. Major changes to the composition after work has begun may require additional time or cost.",
  },
  {
    heading: "Refunds and Cancellation",
    body: "Orders may be cancelled without charge before work begins. Once a sketch has been started, it cannot be refunded in full, as the time spent is not recoverable. We will always discuss any concerns with you fairly and promptly.",
  },
  {
    heading: "Delivery",
    body: "Sketches are delivered in protective packaging. We are not responsible for damage caused by carriers once the artwork has been handed over, but we will always help resolve any delivery issue.",
  },
  {
    heading: "Intellectual Property",
    body: "You retain all rights to the photographs you provide. The finished sketch is yours to keep, display and gift. Unless you ask us otherwise, we may display finished work in our gallery and on social media.",
  },
  {
    heading: "Limitation of Liability",
    body: "Our liability for any order is limited to the amount paid for that order.",
  },
  {
    heading: "Changes to These Terms",
    body: "We may update these terms from time to time. The latest version will always be available on this page.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        description={`The terms that apply to orders placed with ${site.name}.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer size="narrow" className="space-y-8">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-serif text-2xl text-ink">
                {section.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-stone">
                {section.body}
              </p>
            </div>
          ))}
          <p className="text-sm text-stone">
            Questions about these terms? Email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-ink underline underline-offset-4 transition hover:text-bronze"
            >
              {site.email}
            </a>
            .
          </p>
        </PageContainer>
      </section>
    </>
  );
}