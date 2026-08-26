import Image from "next/image";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export function GiftBanner() {
  return (
    <section className="bg-accent-light/60">
      <PageContainer className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="font-script text-2xl text-accent">A gift from the heart</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-semibold text-ink sm:text-4xl">
            The Gift That Says What Words Can&apos;t
          </h2>
          <p className="mt-4 max-w-md text-pretty text-muted">
            Birthdays, anniversaries, farewells — a handmade charcoal portrait
            or painting turns a treasured memory into a keepsake they&apos;ll
            hold onto for years. Commission ahead of the occasion and we&apos;ll
            make sure it arrives on time.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              href="/order"
              trackEvent="order_click"
              trackParams={{ source: "gift_banner" }}
            >
              Commission a Gift Portrait
            </Button>
            <Button
              href={whatsappUrl(whatsappMessages.custom)}
              external
              variant="outline"
              trackEvent="whatsapp_click"
              trackParams={{ source: "gift_banner" }}
            >
              Ask About a Custom Portrait
            </Button>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-2 rounded-sm border border-line bg-white/50"
            />
            <div className="relative overflow-hidden rounded-sm shadow-lift">
              <Image
                src="/images/artworks/classical-girl.jpg"
                alt="Handmade charcoal portrait of a classical Indian dancer, ideal as a gift"
                width={710}
                height={975}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}