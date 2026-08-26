import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/layout/CTASection";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PageContainer } from "@/components/layout/PageContainer";
import { Divider } from "@/components/common/Divider";

export const metadata: Metadata = {
  title: "About the Artists",
  description:
    "Meet Jenil Joshi and Vyom Patadiya, the artists behind the handmade charcoal portraits and oil paintings.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About the Artists | Creative Portraits",
    description: "Meet the hands behind the handmade portraits and paintings.",
  },
};

const stats = [
  { value: "2", label: "Artists, One Vision" },
  { value: "100%", label: "Handmade" },
  { value: "6+", label: "Featured Works" },
  { value: "100%", label: "Made in India" },
];

const tools = [
  "Charcoal",
  "Graphite pencils",
  "Oil paints",
  "Brushes",
  "Blending stumps",
  "Acid-free archival paper",
  "Fixative spray",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Meet the artists"
        title="About the Artists"
        description={`Behind every portrait is a patient hand, a sharp charcoal and a deep love for faces and stories.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="py-12 sm:py-16">
        <PageContainer className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-2 rounded-sm border border-line bg-white/40"
            />
            <div className="relative overflow-hidden rounded-sm shadow-lift">
              <Image
                src="/images/artworks/the-drenched.jpg"
                alt="Charcoal portrait artwork 'The Drenched' by the artists"
                width={1295}
                height={1600}
                className="h-auto w-full"
              />
            </div>
          </div>
          <div>
            <p className="font-script text-2xl text-accent">
              {siteConfig.brandName}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Two Artists, One Craft
            </h2>
            <div className="mt-5 space-y-4 text-pretty leading-relaxed text-muted">
              <p>
                We are {siteConfig.artistName}, two partners based in Gujarat,
                India, dedicated to the craft of fine art. Together, we create
                personalized black and white portraits and paintings that
                capture more than just a face.
              </p>
              <p>
                Our approach is simple and heartfelt — we prioritize the small
                nuances that make each story unique. We transform your favorite
                memories into hand-drawn treasures for you and your loved ones
                to keep.
              </p>
            </div>
            <Divider className="my-8 max-w-xs" />
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold text-accent sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="border-t border-line bg-white/40 py-16 sm:py-20">
        <PageContainer>
          <SectionHeading
            eyebrow="Tools of the trade"
            title="Materials Used"
            description="Quality tools and materials make portraits and paintings that last for generations."
          />
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-line bg-white/60 px-5 py-2 text-sm text-muted"
              >
                {tool}
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <CTASection
        title="Commission Your Portrait or Painting"
        description="Limited slots available for bespoke charcoal portraits and original oil paintings. Share your vision and secure your commission."
      />
    </>
  );
}