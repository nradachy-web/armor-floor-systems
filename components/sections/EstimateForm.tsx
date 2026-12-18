"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import {
  CONVERSIONS,
  copyToLedger,
  heldAsSalesPitch,
  isTestVisit,
  reportConversion,
} from "@/lib/gtag";

const projectTypes = [
  "Garage",
  "Basement",
  "Commercial",
  "Patio or Ramp",
  "Concrete Polishing",
  "Other",
];

const field =
  "w-full border border-line-2 bg-steel-900 px-4 py-3 text-[0.95rem] text-white placeholder:text-steel-500 transition focus:border-armor focus:outline-none focus:ring-1 focus:ring-armor/40";
const label =
  "font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.14em] text-steel-400 mb-2 block";

export function EstimateForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("botcheck")) return; // honeypot
    setStatus("sending");
    const payload: Record<string, string> = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "",
      subject: "New estimate request from armorfloorsystems.com",
      from_name: "Armor Floors Systems Website",
    };
    fd.forEach((v, k) => (payload[k] = String(v)));

    // Ledger copy for the Modern Apex portal, built before the form resets. It posts whatever
    // Web3Forms answers, so every submission is on record even if the email lane fails.
    const details = [
      payload.city && `City: ${payload.city}`,
      payload.project_type && `Project: ${payload.project_type}`,
      payload.square_footage && `Square footage: ${payload.square_footage}`,
      payload.message && `Message: ${payload.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    const ledgerFields = {
      name: payload.name ?? "",
      email: payload.email ?? "",
      phone: payload.phone ?? "",
      message: details,
    };

    // A vendor pitch stops here: the portal has it for Modern Apex to review, and nothing goes
    // to the business inbox or to Google Ads. The sender sees the same thank-you as anyone.
    if (await heldAsSalesPitch(ledgerFields)) {
      setStatus("ok");
      form.reset();
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.success) {
        if (!isTestVisit()) reportConversion(CONVERSIONS.formLead);
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    copyToLedger(ledgerFields);
  }

  if (status === "ok") {
    return (
      <div className="border border-line bg-steel-900 p-8 sm:p-10 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center border border-armor text-armor">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4 10-10"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="display-md text-white mt-6">Request received</h3>
        <p className="mx-auto mt-3 max-w-md body text-steel-300">
          Thanks. We&apos;ll reach out shortly to set up your free estimate. Need
          us sooner? Call us directly.
        </p>
        <a
          href={site.phoneHref}
          className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[0.85rem] text-white hover:text-armor transition-colors"
        >
          {site.phone}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-line bg-coal p-6 sm:p-8">
      {/* honeypot */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="ef-name">
            Name
          </label>
          <input
            id="ef-name"
            name="name"
            required
            autoComplete="name"
            className={field}
            placeholder="Your name"
          />
        </div>
        <div>
          <label className={label} htmlFor="ef-phone">
            Phone
          </label>
          <input
            id="ef-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={field}
            placeholder="(616) 000-0000"
          />
        </div>
        <div>
          <label className={label} htmlFor="ef-email">
            Email
          </label>
          <input
            id="ef-email"
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            placeholder="you@email.com"
          />
        </div>
        <div>
          <label className={label} htmlFor="ef-city">
            City
          </label>
          <input
            id="ef-city"
            name="city"
            type="text"
            autoComplete="address-level2"
            className={field}
            placeholder="Grand Rapids"
          />
        </div>
        <div>
          <label className={label} htmlFor="ef-project">
            Project type
          </label>
          <select id="ef-project" name="project_type" className={field} defaultValue="">
            <option value="">Select one</option>
            {projectTypes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="ef-sqft">
            Approx. square footage
          </label>
          <input
            id="ef-sqft"
            name="square_footage"
            type="text"
            inputMode="numeric"
            className={field}
            placeholder="e.g. 600"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className={label} htmlFor="ef-message">
          Tell us about your space
        </label>
        <textarea
          id="ef-message"
          name="message"
          rows={4}
          className={field}
          placeholder="Condition of the concrete, the finish you have in mind, your timeline..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 bg-armor hover:bg-armor-bright text-white font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[0.92rem] px-7 py-4 transition-colors shadow-[0_2px_0_var(--color-armor-deep)] hover:shadow-[0_2px_0_var(--color-armor-strong)] active:translate-y-px disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Get My Free Estimate"}
        {status !== "sending" ? (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className="transition-transform group-hover:translate-x-1"
          >
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </button>

      {status === "error" ? (
        <div className="mt-4 flex items-center gap-2 border border-line-2 bg-steel-900 px-4 py-3 small text-steel-300">
          <span>
            Something went wrong. Please call us at{" "}
            <a href={site.phoneHref} className="text-armor font-semibold underline">
              {site.phone}
            </a>
            .
          </span>
        </div>
      ) : (
        <p className="mt-4 text-center small text-steel-500">
          No spam, no pressure. We usually reply the same day.
        </p>
      )}
    </form>
  );
}
