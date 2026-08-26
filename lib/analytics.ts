export type AnalyticsEvent =
  | "page_view"
  | "gallery_view"
  | "pricing_view"
  | "order_click"
  | "whatsapp_click"
  | "payment_click"
  | "contact_submit";

export type EventParams = Record<string, string | number | boolean>;

/**
 * Lightweight analytics helper. Sends a gtag event when Google Analytics is
 * configured (NEXT_PUBLIC_GA_ID) and silently no-ops otherwise.
 */
export function track(
  event: AnalyticsEvent,
  params?: EventParams
): void {
  trackEvent(event, params);
}

/**
 * Sends an analytics event when Google Analytics is configured. Kept broad so
 * page-level instrumentation can use descriptive event names as needed.
 */
export function trackEvent(event: string, params?: EventParams): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_GA_ID) return;
  const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void })
    .gtag;
  if (typeof gtag === "function") {
    gtag("event", event, params);
  }
}
