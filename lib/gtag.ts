/** Google Ads conversion tracking (account 828-517-7607). Labels come from the
 *  "Website Lead - Contact Form" and "Website Call Click" conversion actions. */
export const GOOGLE_ADS_ID = "AW-18287330756";

export const CONVERSIONS = {
  formLead: `${GOOGLE_ADS_ID}/Zp3sCMDRgNYcEMSLipBE`,
  callClick: `${GOOGLE_ADS_ID}/94qQCMPRgNYcEMSLipBE`,
} as const;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function reportConversion(sendTo: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", { send_to: sendTo });
}
