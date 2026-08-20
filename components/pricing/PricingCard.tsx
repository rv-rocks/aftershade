import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { TrackClick } from "@/components/analytics/TrackClick";
import { formatPrice } from "@/lib/utils";
import { whatsappLinks } from "@/lib/whatsapp";
import type { PricingPlan } from "@/types";

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <article
      className={`flex h-full flex-col border bg-paper p-7 ${
        plan.popular ? "border-ink" : "border-line"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-serif text-2xl text-ink">{plan.title}</h2>
        {plan.popular && <Badge tone="ink">Popular</Badge>}
      </div>
      <dl className="mt-5 space-y-2 text-sm">
        {plan.size && (
          <div className="flex justify-between gap-4">
            <dt className="text-stone">Size</dt>
            <dd className="text-right text-ink">{plan.size}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className="text-stone">Subjects</dt>
          <dd className="text-right text-ink">{plan.subjects}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-stone">Paper</dt>
          <dd className="text-right text-ink">{plan.paper}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-stone">Delivery</dt>
          <dd className="text-right text-ink">{plan.delivery}</dd>
        </div>
      </dl>
      <p className="mt-6 font-serif text-4xl text-ink">
        {formatPrice(plan.price, plan.currency)}
      </p>
      <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm text-stone">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-1.5 h-px w-4 shrink-0 bg-bronze"
            />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-2 pt-8">
        <TrackClick
          event="order_click"
          params={{ source: "pricing", plan: plan.id }}
        >
          <Button href="/order" className="w-full">
            Order This Sketch
          </Button>
        </TrackClick>
        {plan.paymentLink && (
          <TrackClick
            event="payment_click"
            params={{ source: "pricing", plan: plan.id }}
          >
            <Button
              href={plan.paymentLink}
              external
              variant="secondary"
              className="w-full"
            >
              Pay via Razorpay
            </Button>
          </TrackClick>
        )}
        <TrackClick
          event="whatsapp_click"
          params={{ source: "pricing", plan: plan.id }}
        >
          <Button
            href={whatsappLinks.order(plan.title, plan.size)}
            external
            variant="ghost"
            className="w-full"
          >
            Ask on WhatsApp
          </Button>
        </TrackClick>
      </div>
    </article>
  );
}