export type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Client-only event tracking. No-ops when Google Analytics is not
// configured.
export function trackEvent(event: string, params?: EventParams): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}