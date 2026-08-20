import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { CtaSection } from "@/components/common/CtaSection";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { whatsappLinks } from "@/lib/whatsapp";

const steps = [
  {
    number: "01",
    title: "Send Your Photo",
    text: "Share a clear photo of the person or pet through the order form or WhatsApp.",
  },
  {
    number: "02",
    title: "Choose Size",
    text: "Pick the package that suits your wall, desk or gift — from A4 to A2.",
  },
  {
    number: "03",
    title: "Make Payment",
    text: "Pay securely with a Razorpay payment link. We confirm your order right away.",
  },
  {
    number: "04",
    title: "Sketch in Progress",
    text: "Your sketch is drawn entirely by hand. You may receive progress updates along the way.",
  },
  {
    number: "05",
    title: "Preview & Approval",
    text: "You receive a digital preview and can request small adjustments before finalisation.",
  },
  {
    number: "06",
    title: "Delivery",
    text: "Your finished sketch is safely packaged and delivered to your address.",
  },
];

const goodPhotoDos = [
  "Clear, unobstructed face",
  "Good, even lighting",
  "High resolution with sharp focus on the eyes",
  "A natural, relaxed expression",
];

const goodPhotoDonts = [
  "Heavily blurred or shaky photos",
  "Faces hidden behind hands, phones or objects",
  "Strong backlighting or deep shadows",
  "Screenshots and heavily edited images",
];

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "From photo to finished sketch — the six-step process behind every custom portrait order.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title="How It Works"
        description="A simple, transparent process — from the photo you send to the sketch that arrives at your door."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "How It Works" },
        ]}
      />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer>
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="border border-line bg-paper p-8">
                <p className="font-serif text-4xl text-bronze">{step.number}</p>
                <h2 className="mt-4 font-serif text-xl text-ink">
                  {step.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>
      <section className="border-t border-line bg-paper py-16 md:py-24">
        <PageContainer>
          <SectionHeading
            eyebrow="Before you order"
            title="What Makes a Good Reference Photo?"
            description="The right photo is the single biggest factor in how your sketch turns out."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="border border-line bg-cream p-8">
              <h3 className="font-serif text-xl text-ink">Look for</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-stone">
                {goodPhotoDos.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-1.5 h-px w-4 shrink-0 bg-bronze" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-line bg-cream p-8">
              <h3 className="font-serif text-xl text-ink">Avoid</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-stone">
                {goodPhotoDonts.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-1.5 h-px w-4 shrink-0 bg-stone/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/order" size="lg">
              Start Your Order
            </Button>
            <Button
              href="/faq"
              variant="secondary"
              size="lg"
            >
              Read the FAQ
            </Button>
          </div>
        </PageContainer>
      </section>
      <CtaSection
        title="Questions before you order?"
        description="We’re happy to look at your photo and advise on the best size and style."
        primary={{
          label: "Order Your Sketch",
          href: "/order",
          event: "order_click",
          params: { source: "how_it_works_cta" },
        }}
        secondary={{
          label: "Chat With Artist",
          href: whatsappLinks.chat(),
          external: true,
          event: "whatsapp_click",
          params: { source: "how_it_works_cta" },
        }}
      />
    </>
  );
}