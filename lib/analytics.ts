export type AnalyticsEvent =
  | "page_view"
  | "gallery_view"
  | "pricing_view"
  | "order_click"
  | "whatsapp_click"
  | "payment_click"
  | "contact_submit";

/**
 * Lightweight analytics helper. Sends a gtag event when Google Analytics is
 * configured (NEXT_PUBLIC_GA_ID) and silently no-ops otherwise.
 */
export function track(
  event: AnalyticsEvent,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_GA_ID) return;
  const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void })
    .gtag;
  if (typeof gtag === "function") {
    gtag("event", event, params);
  }
}