import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PageContainer } from "@/components/layout/PageContainer";

const steps = [
  {
    number: "01",
    title: "Send your photo",
    text: "Share a clear photo through the order form or WhatsApp.",
  },
  {
    number: "02",
    title: "Choose size & pay",
    text: "Pick a package and pay securely via Razorpay.",
  },
  {
    number: "03",
    title: "Receive your sketch",
    text: "Approve the preview, then get the original delivered.",
  },
];

export function HowItWorksPreview() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <PageContainer>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="How it works"
            title="From Photo to Keepsake in Three Steps"
          />
          <Link
            href="/how-it-works"
            className="shrink-0 text-sm font-medium text-ink underline underline-offset-4 transition hover:text-bronze"
          >
            See the full process →
          </Link>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="border border-line bg-paper p-8">
              <p className="font-serif text-3xl text-bronze">{step.number}</p>
              <h3 className="mt-4 font-serif text-xl text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
}