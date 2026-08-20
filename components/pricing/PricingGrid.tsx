import { PricingCard } from "@/components/pricing/PricingCard";
import { pricingPlans } from "@/data/pricing";

export function PricingGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {pricingPlans.map((plan) => (
        <PricingCard key={plan.id} plan={plan} />
      ))}
    </div>
  );
}