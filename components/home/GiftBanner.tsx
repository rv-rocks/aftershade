import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export function GiftBanner() {
  return (
    <section className="border-y border-line bg-sand">
      <PageContainer className="py-14 text-center md:py-20">
        <p className="font-script text-3xl text-bronze">
          A gift they’ll keep forever
        </p>
        <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl">
          Give the Gift of a Handmade Sketch
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-stone">
          Birthdays, anniversaries, weddings, farewells — a portrait of the
          person who matters most is a gift that outlives every other one.
        </p>
        <Button href="/order" size="lg" className="mt-8">
          Order a Gift Sketch
        </Button>
      </PageContainer>
    </section>
  );
}