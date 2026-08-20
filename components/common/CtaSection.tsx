import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { TrackClick } from "@/components/analytics/TrackClick";
import type { EventParams } from "@/lib/analytics";

interface CtaSectionProps {
  title: string;
  description?: string;
  primary: {
    label: string;
    href: string;
    external?: boolean;
    event?: string;
    params?: EventParams;
  };
  secondary?: {
    label: string;
    href: string;
    external?: boolean;
    event?: string;
    params?: EventParams;
  };
}

export function CtaSection({
  title,
  description,
  primary,
  secondary,
}: CtaSectionProps) {
  return (
    <section className="bg-ink text-cream">
      <PageContainer className="py-16 text-center md:py-24">
        <p className="font-script text-3xl text-bronze">Let’s begin</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl tracking-tight md:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-xl text-cream/70">{description}</p>
        )}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {primary.event ? (
            <TrackClick event={primary.event} params={primary.params}>
              <Button
                href={primary.href}
                external={primary.external}
                variant="accent"
                size="lg"
              >
                {primary.label}
              </Button>
            </TrackClick>
          ) : (
            <Button
              href={primary.href}
              external={primary.external}
              variant="accent"
              size="lg"
            >
              {primary.label}
            </Button>
          )}
          {secondary &&
            (secondary.event ? (
              <TrackClick event={secondary.event} params={secondary.params}>
                <Button
                  href={secondary.href}
                  external={secondary.external}
                  variant="outline-light"
                  size="lg"
                >
                  {secondary.label}
                </Button>
              </TrackClick>
            ) : (
              <Button
                href={secondary.href}
                external={secondary.external}
                variant="outline-light"
                size="lg"
              >
                {secondary.label}
              </Button>
            ))}
        </div>
      </PageContainer>
    </section>
  );
}