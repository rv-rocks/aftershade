import Image from "next/image";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { TrackClick } from "@/components/analytics/TrackClick";

export function Hero() {
  return (
    <section className="border-b border-line bg-paper">
      <PageContainer className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-14 md:py-24">
        <div>
          <p className="font-script text-3xl text-bronze">
            Handmade portraits
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Turn Your Memories Into Timeless Sketches
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone">
            Custom handmade sketches for your loved ones, beautiful memories
            and special occasions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackClick event="order_click" params={{ source: "hero" }}>
              <Button href="/order" size="lg">
                Order Your Sketch
              </Button>
            </TrackClick>
            <Button href="/gallery" variant="secondary" size="lg">
              View Gallery
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden border border-line shadow-[0_24px_60px_-32px_rgba(23,23,23,0.45)]">
          <Image
            src="/images/hero/hero-sketch.svg"
            alt="Placeholder hero sketch — replace with the artist’s best work"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </PageContainer>
    </section>
  );
}