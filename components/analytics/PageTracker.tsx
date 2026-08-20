"use client";

import { useEffect, useRef } from "react";
import { trackEvent, type EventParams } from "@/lib/analytics";

// Fires a one-off engagement event when mounted.
export function PageTracker({
  event,
  params,
}: {
  event: string;
  params?: EventParams;
}) {
  const paramsRef = useRef(params);

  useEffect(() => {
    trackEvent(event, paramsRef.current);
  }, [event]);

  return null;
}