import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { site } from "@/data/site";

// PLACEHOLDER legal text — have it reviewed for the actual business
// before launch.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How your information is collected, used and protected when you order a custom sketch.",
};

const sections = [
  {
    heading: "Information We Collect",
    body: "When you place an order or contact us, we collect the details you provide: your name, WhatsApp number, email address, delivery address and the photographs you send us for your sketch. We also collect basic analytics data (such as pages visited) through Google Analytics.",
  },
  {
    heading: "How We Use Your Information",
    body: "Your details are used to create and deliver your sketch, communicate with you about your order, and process payments. The photographs you send are used solely to create your commissioned artwork and are not used for any other purpose.",
  },
  {
    heading: "Payments",
    body: "Payments are processed by Razorpay. We never see or store your card numbers, UPI credentials or other payment details. Razorpay’s own privacy policy applies to that transaction.",
  },
  {
    heading: "WhatsApp Communication",
    body: "Order updates and previews are shared through WhatsApp. By providing your number, you agree to receive messages related to your order.",
  },
  {
    heading: "Your Photographs",
    body: "You retain all rights to the photographs you send us. We do not publish customer photographs without your permission. If you would like your finished sketch removed from our gallery or website, contact us and we will take it down.",
  },
  {
    heading: "Analytics",
    body: "We use Google Analytics to understand how visitors use the website. This may include cookies and similar technologies. You can opt out of Google Analytics through the browser options or Google’s advertising settings.",
  },
  {
    heading: "Data Retention",
    body: "Order information is retained only as long as needed to fulfil your order and meet any legal obligations. Photographs are deleted after your sketch is delivered unless you ask us to keep them.",
  },
  {
    heading: "Your Rights",
    body: "You may request a copy of the personal data we hold about you, or ask us to correct or delete it, by contacting us using the details below.",
  },
  {
    heading: "Changes to This Policy",
    body: "We may update this policy from time to time. The latest version will always be available on this page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description={`How ${site.name} handles your information.`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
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
            Questions about this policy? Email{" "}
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