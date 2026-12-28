import { siteConfig } from "@/data/site";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

type CTASectionProps = {
  title?: string;
  description?: string;
  /** Set to false on the order page, where the button would link to itself. */
  showOrderButton?: boolean;
};

export function CTASection({
  title = "Ready to Turn a Memory Into Art?",
  description = `Message ${siteConfig.artistName} on WhatsApp to start your custom charcoal portrait or painting, or place your order directly.`,
  showOrderButton = true,
}: CTASectionProps) {
  return (
    <section className="bg-dark text-cream">
      <PageContainer className="py-16 text-center sm:py-24">
        <p className="font-script text-2xl text-accent-bright">Begin your portrait</p>
        <h2 className="mt-2 text-balance font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-cream/70 sm:text-lg">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {showOrderButton ? (
            <Button href="/order" variant="light" size="lg">
              Commission a Portrait
            </Button>
          ) : null}
          <Button
            href={whatsappUrl(whatsappMessages.chat)}
            external
            variant="outline-light"
            size="lg"
          >
            Chat With Artist
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}