import type { Metadata } from "next";
import { processSteps } from "@/data/site";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/layout/CTASection";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Learn how to commission a custom charcoal portrait or painting — from sending your photo to delivery. Plus tips for choosing the perfect reference photo.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How It Works | Creative Portraits",
    description: "A simple six-step process from photo to finished artwork.",
  },
};

const photoTips = [
  "Clear face — make sure the face isn't hidden by objects or shadows.",
  "Good lighting — soft, even natural light brings out the features.",
  "Good resolution — the sharper the photo, the more detail we can capture.",
  "Avoid heavily blurred photos — blur hides the details that matter.",
  "Avoid covered faces — hats, sunglasses and angles can hide the likeness.",
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="The process"
        title="How It Works"
        description="Commissioning a custom portrait is simple. Follow these six steps and you'll have a beautiful, handmade artwork on its way to you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "How It Works" }]}
      />

      <section className="py-12 sm:py-16">
        <PageContainer>
          <ol className="space-y-10">
            {processSteps.map((step, index) => (
              <li
                key={step.number}
                className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-8"
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl font-semibold text-accent sm:text-5xl"
                  >
                    {step.number}
                  </span>
                  <div className="sm:hidden">
                    <h2 className="font-display text-xl font-semibold text-ink">
                      {step.title}
                    </h2>
                  </div>
                </div>
                <div className="border-l border-line pb-10 pl-6 sm:pl-0 sm:border-l-0">
                  <h2 className="hidden font-display text-2xl font-semibold text-ink sm:block">
                    {step.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-pretty text-muted">
                    {step.description}
                  </p>
                  {index === 0 ? (
                    <Button
                      href={whatsappUrl(whatsappMessages.order)}
                      external
                      variant="outline"
                      size="sm"
                      className="mt-5"
                      trackEvent="whatsapp_click"
                      trackParams={{ source: "how_it_works" }}
                    >
                      Send Your Photo
                    </Button>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      <section className="border-y border-line bg-white/40 py-16 sm:py-20">
        <PageContainer>
          <SectionHeading
            eyebrow="Get it right the first time"
            title="What Makes a Good Reference Photo?"
            description="The photo you send decides how much detail and likeness your sketch can capture."
          />
          <ul className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
            {photoTips.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-3 rounded-sm border border-line bg-white/60 p-4 text-sm text-muted"
              >
                <span aria-hidden="true" className="mt-0.5 text-accent">
                  ✓
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <CTASection
        title="Ready to Start?"
        description="Send your photo on WhatsApp and we'll take it from there."
      />
    </>
  );
}