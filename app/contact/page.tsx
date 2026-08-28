import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { EstimateForm } from "@/components/sections/EstimateForm";
import { Stars } from "@/components/ui/Stars";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Free Estimate for Epoxy & Concrete Floor Coatings",
  description:
    "Request a free, no-pressure floor coating estimate from Armor Floors Systems. Garage, basement, commercial, patio and polished concrete floors across West Michigan. 0% financing available.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Free estimate"
        title={
          <>
            Get a free
            <br />
            <span className="text-armor">estimate.</span>
          </>
        }
        lead="Tell us about your space and we'll get you a fast, honest quote, most within a day. No pressure, no obligation."
      />

      <section className="bg-void steel-grain py-16 md:py-24 border-t border-line">
        <div className="wrap-wide grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* form */}
          <div className="lg:order-last">
            <EstimateForm />
          </div>

          {/* contact info */}
          <aside className="lg:order-first">
            <p className="eyebrow text-steel-400 tick mb-4">Talk to us</p>
            <h2 className="display-lg text-white">
              Prefer to call? We&apos;d love to hear about it.
            </h2>

            <ul className="mt-8 divide-y divide-line border-y border-line">
              <li className="py-5">
                <p className="eyebrow text-steel-500 mb-2">Phone</p>
                <a
                  href={site.phoneHref}
                  className="font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[1.15rem] text-white hover:text-armor transition-colors"
                >
                  {site.phone}
                </a>
              </li>
              <li className="py-5">
                <p className="eyebrow text-steel-500 mb-2">Email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="body text-steel-200 hover:text-white transition-colors break-all"
                >
                  {site.email}
                </a>
              </li>
              <li className="py-5">
                <p className="eyebrow text-steel-500 mb-2">Hours</p>
                <p className="body text-steel-300">{site.hours}</p>
              </li>
              <li className="py-5">
                <p className="eyebrow text-steel-500 mb-2">Service area</p>
                <p className="body text-steel-300">
                  {site.region}. Based in {site.cityLine}.
                </p>
              </li>
            </ul>

            <div className="mt-8 border border-armor/30 bg-armor/10 p-6">
              <p className="eyebrow text-armor mb-2">0% financing available</p>
              <p className="body text-steel-300">
                Love the floor but want to spread the cost? Ask us about our 0%
                financing plans when you reach out.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <Stars />
              <span className="font-[family-name:var(--font-mono)] text-[0.8rem] text-steel-400">
                Rated 5.0 · 24 Google reviews · A+ BBB
              </span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
