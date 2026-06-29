import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-void">
      {/* floor photo */}
      <Image
        src="/photos/metallic-orange-hero.jpg"
        alt="Marbled metallic epoxy floor by Armor Floors Systems"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* darkening + grain + sheen */}
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/85 to-void/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-void/90 via-void/30 to-transparent" />
      <div className="absolute inset-0 steel-grain" />
      <div className="absolute inset-0 sheen" />

      <div className="relative wrap-wide pb-16 pt-32 w-full">
        <div className="max-w-3xl">
          <p className="eyebrow text-steel-300 tick mb-7">
            Epoxy · Polyaspartic · Polished Concrete
          </p>

          <h1 className="display-2xl text-white">
            Floors built
            <br />
            like <span className="text-armor">armor.</span>
          </h1>

          <p className="lead text-steel-200 mt-7 max-w-xl">
            Garage, basement, and commercial floor coatings across Grand Rapids and West
            Michigan — ground down, built up, and sealed to outlast the building.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-9">
            <Button href="/contact" variant="primary">
              Get a Free Estimate
            </Button>
            <Button href="/gallery" variant="outline">
              See Our Work
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 mt-10">
            <span className="inline-flex items-center gap-2">
              <Stars />
              <span className="font-[family-name:var(--font-mono)] text-[0.8rem] text-steel-300">
                5.0 · 24 Google reviews
              </span>
            </span>
            <span className="hidden sm:inline text-steel-600">|</span>
            <span className="font-[family-name:var(--font-mono)] text-[0.8rem] text-steel-300">
              500+ floors completed
            </span>
            <span className="hidden sm:inline text-steel-600">|</span>
            <span className="font-[family-name:var(--font-mono)] text-[0.8rem] text-steel-300">
              Family-owned since {site.founded}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
