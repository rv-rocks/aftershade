import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CtaSection } from "@/components/common/CtaSection";
import { site } from "@/data/site";

// PLACEHOLDER: statistics below are indicative. Confirm real numbers
// with the artist before launch.
const stats = [
  { value: "6+", label: "Years of experience" },
  { value: "1000+", label: "Sketches completed" },
  { value: "500+", label: "Happy customers" },
  { value: "100%", label: "Handmade" },
];

const tools = [
  "Graphite pencils (6B–4H)",
  "Premium sketch paper",
  "Kneaded and vinyl erasers",
  "Fineliners for detail work",
  "Archival mounting and packaging",
];

export const metadata: Metadata = {
  title: "About the Artist",
  description: `The story, philosophy and tools behind ${site.name} — handmade portrait sketches drawn entirely by hand.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About the Artist"
        description={`Meet ${site.artistName} — the artist behind every sketch.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-sand">
            <Image
              src="/images/artist/artist-portrait.svg"
              alt="Placeholder artist photograph — replace with a real photo of the artist"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="The story"
              title="Sketching Is a Patient Craft"
            />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-stone">
              <p>
                {site.artistName} fell in love with drawing as a child,
                filling school notebooks with portraits of friends and family.
                What began as a pastime grew into a craft built on patience,
                observation and a respect for the person in front of the
                pencil.
              </p>
              <p>
                Every commission follows the same belief: a portrait is not
                just a likeness — it is a memory. The goal is to capture the
                expression, the light and the feeling of the photograph, so
                the finished sketch feels like the person, not a copy of a
                picture.
              </p>
              <p>
                Work is done entirely by hand, one sketch at a time, which is
                why each order is taken with care and why the process includes
                a preview before finalisation.
              </p>
            </div>
            <blockquote className="mt-8 border-l-2 border-bronze pl-5 font-serif text-xl italic leading-relaxed text-ink">
              “A good sketch should feel like the person you love, not like a
              drawing of them.”
            </blockquote>
          </div>
        </PageContainer>
      </section>
      <section className="border-y border-line bg-ink py-14 text-cream md:py-16">
        <PageContainer>
          <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-serif text-4xl text-bronze md:text-5xl">
                  {stat.value}
                </dd>
                <dt className="mt-2 text-xs uppercase tracking-[0.2em] text-cream/60">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </PageContainer>
      </section>
      <section className="bg-cream py-16 md:py-24">
        <PageContainer>
          <SectionHeading
            eyebrow="The studio"
            title="Tools & Materials"
            description="Simple tools, used carefully."
          />
          <ul className="mt-8 grid max-w-2xl gap-3">
            {tools.map((tool) => (
              <li
                key={tool}
                className="flex items-center gap-3 border border-line bg-paper px-5 py-3.5 text-sm text-ink"
              >
                <span aria-hidden="true" className="h-px w-4 bg-bronze" />
                {tool}
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>
      <CtaSection
        title="Would you like a sketch of someone you love?"
        description="Start with a photo and a size — we handle the rest."
        primary={{
          label: "Order Your Sketch",
          href: "/order",
          event: "order_click",
          params: { source: "about_cta" },
        }}
        secondary={{ label: "View Gallery", href: "/gallery" }}
      />
    </>
  );
}