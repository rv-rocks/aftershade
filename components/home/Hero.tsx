import Image from "next/image";
import { siteConfig, trustIndicators } from "@/data/site";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_20%,#E9DFD0_0%,transparent_100%)]"
      />
      <PageContainer className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <p className="font-script text-2xl text-accent">
            {siteConfig.brandName}
          </p>
          <h1 className="mt-3 text-balance font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted sm:text-lg">
            Handmade black and white portraits and paintings created from your
            favourite photographs, for you and your loved ones.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/order" size="lg" trackEvent="order_click">
              Commission a Portrait
            </Button>
            <Button
              href="/gallery"
              variant="outline"
              size="lg"
              trackEvent="gallery_view"
            >
              View Gallery
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {trustIndicators.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-muted"
              >
                <span aria-hidden="true" className="text-accent">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-3 -rotate-2 rounded-sm border border-line bg-white/40"
          />
          <div className="relative overflow-hidden rounded-sm shadow-lift">
            <Image
              src="/images/artworks/classical-girl.jpg"
              alt="Hand-drawn black and white charcoal portrait artwork by the artist"
              width={1155}
              height={1600}
              priority
              className="h-auto w-full"
            />
          </div>
          <a
            href={whatsappUrl(whatsappMessages.chat)}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-4 -left-4 inline-flex items-center gap-2 rounded-sm bg-white px-4 py-2.5 text-sm font-medium text-ink shadow-lift transition-colors hover:text-accent"
          >
            <span aria-hidden="true" className="text-accent">✎</span>
            Chat With Artist
          </a>
        </div>
      </PageContainer>
    </section>
  );
}