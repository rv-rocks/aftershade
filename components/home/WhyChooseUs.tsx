import { whyChooseUs } from "@/data/site";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PageContainer } from "@/components/layout/PageContainer";

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24">
      <PageContainer>
        <SectionHeading
          eyebrow="Why choose us"
          title="Sketching That Feels Personal"
          description="Not mass-produced prints. A true artist's hands, working from your memories."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item) => (
            <div
              key={item.title}
              className="rounded-sm border border-line bg-white/60 p-6 shadow-soft"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light text-lg text-accent"
              >
                ✦
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}