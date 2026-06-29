import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function CTA() {
  return (
    <section className="relative bg-armor text-white overflow-hidden">
      <div className="absolute inset-0 steel-grain opacity-40" />
      <div className="relative wrap-wide py-20 md:py-24 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
        <div className="max-w-xl">
          <p className="eyebrow text-white/70 mb-4">Free, no-pressure estimate</p>
          <h2 className="display-xl text-white">Ready to armor your floor?</h2>
          <p className="lead text-white/85 mt-4">
            Tell us about your space and we&apos;ll get you a fast, honest quote — most within a day.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Button href="/contact" variant="light">
            Get My Estimate
          </Button>
          <a
            href={site.phoneHref}
            className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[0.92rem] px-7 py-3.5 hover:bg-white/10 transition-colors"
          >
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
