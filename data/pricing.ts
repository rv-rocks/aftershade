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
    paper: "Premium 220 GSM paper",
    delivery: "5–7 days",
    features: [
      "High-detail charcoal portrait",
      "1 subject from a clear photo",
      "Preview before finalization",
      "Safe packaging & delivery",
      "Free minor adjustments",
    ],
  },
  {
    id: "a3-pencil",
    title: "A3 Charcoal Portrait",
    size: "A3",
    price: 2499,
    subjects: "1 subject",
    paper: "Premium 220 GSM paper",
    delivery: "6–8 days",
    features: [
      "High-detail charcoal portrait",
      "1 subject from a clear photo",
      "Larger size for more detail",
      "Preview before finalization",
      "Safe packaging & delivery",
      "Free minor adjustments",
    ],
    popular: true,
  },
  {
    id: "a2-pencil",
    title: "A2 Charcoal Portrait",
    size: "A2",
    price: 3999,
    subjects: "1 subject",
    paper: "Premium 220 GSM paper",
    delivery: "8–10 days",
    features: [
      "High-detail charcoal portrait",
      "1 subject from a clear photo",
      "Museum-grade framing option",
      "Preview before finalization",
      "Safe packaging & delivery",
      "Free minor adjustments",
    ],
  },
  {
    id: "couple",
    title: "Couple Charcoal Portrait",
    size: "A3 / A2",
    price: 2999,
    subjects: "2 subjects",
    paper: "Premium 220 GSM paper",
    delivery: "6–9 days",
    features: [
      "2 subjects from clear photos",
      "Warm, romantic composition",
      "Preview before finalization",
      "Safe packaging & delivery",
      "Free minor adjustments",
    ],
  },
  {
    id: "family",
    title: "Family Charcoal Portrait",
    size: "A3 / A2",
    price: 4999,
    subjects: "Up to 5 subjects",
    paper: "Premium 220 GSM paper",
    delivery: "8–12 days",
    features: [
      "Up to 5 subjects per sketch",
      "Composition designed from multiple photos",
      "Preview before finalization",
      "Safe packaging & delivery",
      "Free minor adjustments",
    ],
  },
  {
    id: "pet",
    title: "Pet Charcoal Portrait",
    size: "A4 / A3",
    price: 1799,
    subjects: "1 pet",
    paper: "Premium 220 GSM paper",
    delivery: "5–7 days",
    features: [
      "Captures your pet's unique character",
      "Detail on fur and eyes",
      "Preview before finalization",
      "Safe packaging & delivery",
      "Free minor adjustments",
    ],
  },
];

export function getPlanById(id: string): PricingPlan | undefined {
  return pricingPlans.find((plan) => plan.id === id);
}