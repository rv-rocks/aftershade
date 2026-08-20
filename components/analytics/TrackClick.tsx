"use client";

import { trackEvent, type EventParams } from "@/lib/analytics";

// Wraps any element and reports a click event to analytics.
export function TrackClick({
  event,
  params,
  children,
}: {
  event: string;
  params?: EventParams;
  children: React.ReactNode;
}) {
  return (
    <span
      className="contents"
      onClick={() => trackEvent(event, params)}
    >
      {children}
    </span>
  );
}