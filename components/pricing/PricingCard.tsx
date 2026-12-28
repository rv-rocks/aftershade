import type { PricingPlan } from "@/types";
import { formatPrice } from "@/lib/utils";
import { orderOnWhatsapp, whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";

type PricingCardProps = {
  plan: PricingPlan;
  className?: string;
};

export function PricingCard({ plan, className }: PricingCardProps) {
  const orderMessage = orderOnWhatsapp(plan.title, plan.size, plan.subjects);
  const hasPaymentLink = Boolean(plan.paymentLink);

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-sm border p-8 shadow-soft",
        plan.popular ? "border-accent bg-white" : "border-line bg-white/60",
        className
      )}
    >
      {plan.popular ? (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-medium uppercase tracking-widest text-white">
          Most Popular
        </span>
      ) : null}

      <h3 className="font-display text-2xl font-semibold text-ink">
        {plan.title}
      </h3>
      <p className="mt-3 flex items-baseline gap-1.5">
        <span className="font-display text-4xl font-semibold text-ink">
          {formatPrice(plan.price)}
        </span>
        <span className="text-sm text-muted">onwards</span>
      </p>

      <dl className="mt-6 space-y-2 text-sm text-muted">
        {plan.size ? (
          <div className="flex justify-between gap-4">
            <dt>Size</dt>
            <dd className="text-ink">{plan.size}</dd>
          </div>
        ) : null}
        <div className="flex justify-between gap-4">
          <dt>Subjects</dt>
          <dd className="text-ink">{plan.subjects}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Paper</dt>
          <dd className="text-ink">{plan.paper}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Delivery</dt>
          <dd className="text-ink">{plan.delivery}</dd>
        </div>
      </dl>

      <ul className="mt-6 space-y-2.5 text-sm text-muted">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span aria-hidden="true" className="mt-0.5 text-accent">
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-3 pt-2">
        <Button
          href={hasPaymentLink ? plan.paymentLink! : whatsappUrl(orderMessage)}
          external
          variant="primary"
          className="w-full"
          trackEvent={hasPaymentLink ? "payment_click" : "whatsapp_click"}
          trackParams={{ plan: plan.id }}
        >
          {hasPaymentLink ? "Pay Now" : "Order on WhatsApp"}
        </Button>
        {!hasPaymentLink ? (
          <Button
            href={whatsappUrl(orderMessage)}
            external
            variant="outline"
            size="sm"
            className="w-full"
            trackEvent="whatsapp_click"
            trackParams={{ plan: plan.id }}
          >
            Ask About a Custom Portrait
          </Button>
        ) : null}
      </div>
    </div>
  );
}