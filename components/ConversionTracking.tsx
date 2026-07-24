"use client";

import { useEffect } from "react";
import { CONVERSIONS, reportConversion } from "@/lib/gtag";

/** Fires the call-click conversion for every tel: link on the site (header,
 *  footer, CTAs, contact page) without instrumenting each component. */
export function ConversionTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (link) reportConversion(CONVERSIONS.callClick);
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
