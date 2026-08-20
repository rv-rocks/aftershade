import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/common/Button";
import { TallyEmbed } from "@/components/tally/TallyEmbed";
import { TrackClick } from "@/components/analytics/TrackClick";
import { site } from "@/data/site";
import { whatsappLinks } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Order",
  description:
    "Order a custom handmade sketch — send your photo, choose a size and pay securely via Razorpay.",
};

const nextSteps = [
  "We review your photo and confirm the details on WhatsApp.",
  "You receive a secure Razorpay payment link and pay.",
  "We start sketching and share a preview for your approval.",
];

export default function OrderPage() {
  return (
    <>
      <PageHero
        title="Order Your Sketch"
        description="Fill in the form below with your details and photo. Prefer to chat? Use WhatsApp instead — both work."
        crumbs={[{ label: "Home", href: "/" }, { label: "Order" }]}
      />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <TallyEmbed
            formUrl={site.tallyOrderFormUrl}
            title="Order form"
          />
          <aside className="space-y-6">
            <div className="border border-line bg-paper p-7">
              <h2 className="font-serif text-xl text-ink">
                What happens next?
              </h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-stone">
                {nextSteps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-serif text-bronze">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div className="border border-line bg-paper p-7">
              <h2 className="font-serif text-xl text-ink">
                Prefer WhatsApp?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                Send us your photo and requirements directly.
              </p>
              <TrackClick event="whatsapp_click" params={{ source: "order" }}>
                <Button
                  href={whatsappLinks.order()}
                  external
                  variant="secondary"
                  className="mt-4 w-full"
                >
                  Order on WhatsApp
                </Button>
              </TrackClick>
            </div>
            <div className="border border-line bg-paper p-7">
              <h2 className="font-serif text-xl text-ink">Photo tips</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                Not sure which photo to send? Our guide will help you choose.
              </p>
              <Button
                href="/blog/how-to-choose-the-perfect-photo-for-a-portrait-sketch"
                variant="ghost"
                className="mt-4 w-full"
              >
                Read the guide
              </Button>
            </div>
          </aside>
        </PageContainer>
      </section>
    </>
  );
}