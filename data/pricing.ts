import type { PricingPlan } from "@/types";

// TODO: Confirm real prices, paper types, delivery timelines and payment links
// with the artist before launch. All values below are placeholders.

export const pricingPlans: PricingPlan[] = [
  {
    id: "a4-pencil",
    title: "A4 Charcoal Portrait",
    size: "A4",
    price: 1499,
    subjects: "1 subject",
    delivery: "5–7 days",
    features: [
      "High-detail charcoal portrait",
    ],
  },
  {
    id: "a3-pencil",
    title: "A3 Charcoal Portrait",
    size: "A3",
    price: 2499,
    subjects: "1 subject",
    delivery: "6–8 days",
    features: [
      "High-detail charcoal portrait",
      "Larger size for more detail",
    ],
    popular: true,
  },
  {
    id: "a2-pencil",
    title: "A2 Charcoal Portrait",
    size: "A2",
    price: 3999,
    subjects: "1 subject",
    delivery: "8–10 days",
    features: [
      "High-detail charcoal portrait",
      "Museum-grade framing option",
    ],
  },
  {
    id: "couple",
    title: "Couple Charcoal Portrait",
    size: "A3 / A2",
    price: 2999,
    subjects: "2 subjects",
    delivery: "6–9 days",
    features: [
      "Warm, romantic composition",
    ],
  },
  {
    id: "family",
    title: "Family Charcoal Portrait",
    size: "A3 / A2",
    price: 4999,
    subjects: "Up to 5 subjects",
    delivery: "8–12 days",
    features: [
      "Composition designed from multiple photos",
    ],
  },
  {
    id: "pet",
    title: "Pet Charcoal Portrait",
    size: "A4 / A3",
    price: 1799,
    subjects: "1 pet",
    delivery: "5–7 days",
    features: [
      "Captures your pet's unique character",
      "Detail on fur and eyes",
    ],
  },
];

// Applies to every plan above, so it is listed once on the pricing page.
export const includedWithEveryPlan: string[] = [
  "Premium 220 GSM paper",
  "Preview before finalization",
  "Free minor adjustments",
  "Safe packaging & delivery",
];

export function getPlanById(id: string): PricingPlan | undefined {
  return pricingPlans.find((plan) => plan.id === id);
}