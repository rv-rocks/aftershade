import { pricingPlans } from "@/data/pricing";
import { PricingCard } from "@/components/pricing/PricingCard";

export function PricingGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {pricingPlans.map((plan) => (
        <PricingCard key={plan.id} plan={plan} />
      ))}
    </div>
  );
}