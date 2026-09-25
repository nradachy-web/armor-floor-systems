/** Google Ads conversion tracking (account 828-517-7607). Labels come from the
 *  "Website Lead - Contact Form" and "Website Call Click" conversion actions. */
export const GOOGLE_ADS_ID = "AW-18287330756";

export const CONVERSIONS = {
  formLead: `${GOOGLE_ADS_ID}/Zp3sCMDRgNYcEMSLipBE`,
  callClick: `${GOOGLE_ADS_ID}/94qQCMPRgNYcEMSLipBE`,
} as const;

/** Modern Apex portal lead ledger token (POST /api/lead-intake), added 2026-09-25. Public by
 *  design: it ships in the page and can only add rows to Armor's own ledger. */
export const APEX_FORM_TOKEN = "fae3d02a3024ef84e736d8f1b6979d0a";

type LeadFields = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  isTest?: boolean;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    apexAttribution?: { attach: (fields: LeadFields) => Promise<boolean> | undefined };
  }
}

/** True on a verification visit (?apx_test=1): the ledger row is marked as a test and no
 *  Google Ads conversion fires. */
export function isTestVisit(): boolean {
  return typeof window !== "undefined" && /[?&]apx_test=1(&|$)/.test(window.location.search);
}

/** Copy a submission to the Modern Apex lead ledger. Never throws, never blocks the form. */
export function copyToLedger(fields: LeadFields) {
  try {
    if (typeof window === "undefined" || !window.apexAttribution) return;
    void window.apexAttribution.attach({ ...fields, isTest: isTestVisit() });
  } catch {
    /* the ledger copy must never break the form */
  }
}

export function reportConversion(sendTo: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", { send_to: sendTo });
}
