import { site } from "@/data/site";

function buildWhatsAppUrl(message: string): string {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function orderMessage(planTitle?: string, planSize?: string): string {
  return [
    "Hi, I would like to order a custom pencil sketch.",
    "",
    `Sketch Type: ${planTitle ?? ""}`,
    `Size: ${planSize ?? ""}`,
    "Number of Subjects:",
  ].join("\n");
}

export const whatsappLinks = {
  order: (planTitle?: string, planSize?: string) =>
    buildWhatsAppUrl(orderMessage(planTitle, planSize)),
  chat: () =>
    buildWhatsAppUrl(
      "Hi! I have a question about ordering a custom sketch.",
    ),
  customSketch: () =>
    buildWhatsAppUrl("Hi, I would like to ask about a custom sketch."),
  question: () => buildWhatsAppUrl("Hi, I have a question."),
};