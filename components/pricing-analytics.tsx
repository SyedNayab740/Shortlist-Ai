"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function PricingAnalytics() {
  useEffect(() => {
    trackEvent("pricing_visit", { page: "pricing" });
  }, []);

  return null;
}
