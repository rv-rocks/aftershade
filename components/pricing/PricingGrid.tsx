import { includedWithEveryPlan, pricingPlans } from "@/data/pricing";
import { PricingCard } from "@/components/pricing/PricingCard";

export function PricingGrid() {
  return (
    <>
      <div className="mb-12 text-center">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Included With Every Portrait
        </h2>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {includedWithEveryPlan.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-accent">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>
    </>
  );
}