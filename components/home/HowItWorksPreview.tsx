import { processSteps } from "@/data/site";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export function HowItWorksPreview() {
  return (
    <section className="bg-dark text-cream">
      <PageContainer className="py-16 sm:py-24">
        <SectionHeading
          eyebrow="How it works"
          title="From Photo to Finished Art"
          description="A simple, personal process — you stay involved at every step."
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => (
            <li key={step.number} className="flex gap-5">
              <span
                aria-hidden="true"
                className="font-display text-3xl font-semibold text-accent"
              >
                {step.number}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-cream">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/70">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <Button
            href="/how-it-works"
            variant="outline"
            className="border-cream/30 text-cream hover:border-accent hover:text-accent"
            trackEvent="order_click"
            trackParams={{ source: "how_it_works_preview" }}
          >
            See the Full Process
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}