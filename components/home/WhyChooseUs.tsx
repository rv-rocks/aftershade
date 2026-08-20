import { SectionHeading } from "@/components/common/SectionHeading";
import { PageContainer } from "@/components/layout/PageContainer";

const reasons = [
  {
    number: "01",
    title: "Drawn entirely by hand",
    text: "Every sketch begins with a blank sheet and a pencil — no templates, no shortcuts, no mass production.",
  },
  {
    number: "02",
    title: "Made from your photo",
    text: "Send your favourite photograph and it becomes a one-of-a-kind portrait that belongs to you.",
  },
  {
    number: "03",
    title: "A careful process",
    text: "You review a digital preview before finalisation, so the result matches your expectations.",
  },
  {
    number: "04",
    title: "Made to be kept",
    text: "Quality paper and safe packaging, so your sketch lasts for generations — not just seasons.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-line bg-paper py-16 md:py-24">
      <PageContainer>
        <SectionHeading
          align="center"
          eyebrow="Why choose us"
          title="The Care Behind Every Sketch"
          description="A premium result comes from a simple, honest process."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {reasons.map((reason) => (
            <article
              key={reason.number}
              className="border border-line bg-cream p-8"
            >
              <p className="font-serif text-3xl text-bronze">{reason.number}</p>
              <h3 className="mt-4 font-serif text-xl text-ink">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                {reason.text}
              </p>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}