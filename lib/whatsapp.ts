import { siteConfig } from "@/data/site";

/**
 * Build a wa.me link with a prefilled message. Goes to the main WhatsApp
 * number unless another is passed. Numbers always come from data/site.ts.
 */
export function whatsappUrl(
  message: string,
  number: string = siteConfig.whatsappNumber
): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  order: `Hi, I would like to order a custom charcoal portrait or painting.

Artwork Type:
Size:
Number of Subjects:`,
  chat: "Hi, I would like to chat with the artists about your portraits and paintings.",
  custom: "Hi, I would like to ask about a custom portrait or painting.",
  question: "Hi, I have a question about your portraits and paintings.",
} as const;

export type WhatsappLabel =
  | "Order on WhatsApp"
  | "Chat With Artist"
  | "Ask About Custom Sketch"
  | "Ask a Question";

export function orderLikeArtwork(title: string): string {
  return `Hi, I saw "${title}" in your gallery and would like to order something like it.

Size:
Number of Subjects:`;
}

export function orderOnWhatsapp(
  planTitle?: string,
  size?: string,
  subjects?: string
): string {
  if (!planTitle) return whatsappMessages.order;
  return `Hi, I would like to order a ${planTitle}.

Size: ${size ?? "Please suggest"}
Number of Subjects: ${subjects ?? "Please suggest"}`;
}