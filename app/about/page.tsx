import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/ui/Reveal";
import { stats, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Our Family-Owned Floor Crew in West Michigan",
  description:
    "Armor Floors Systems is a family-owned floor coating company serving West Michigan since 2019. Led by Omar and his crew, 500+ floors completed, A+ BBB, 5.0 on Google.",
};

const values = [
  {
    t: "Prep is everything",
    d: "A coating is only as good as the slab under it. We diamond-grind to a clean profile and fix what needs fixing before any color goes down. It is the unglamorous part, and it is the whole game.",
  },
  {
    t: "On time, on price",
    d: "We quote it honest and we hold to it. When we say a number and a timeline, that is what you get. Our reviews say it better than we can.",
  },
  {
    t: "We leave it clean",
    d: "We treat your space like ours. Masked, contained, and swept up at the end. More than one customer has told us we left the place cleaner than we found it.",
  },
  {
    t: "Built to outlast the building",
    d: "We use the right system for the job, sealed for years of easy-clean service. A floor we put down should be the last one you think about.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title={
          <>
            A family crew
            <br />
            that <span className="text-armor">grinds.</span>
          </>
        }
        lead="Armor Floors Systems is a family-owned floor coating company based in the Rockford and Grand Rapids area, serving West Michigan since 2019."
        photo="/photos/garage-flake-2.jpg"
      />

      {/* story */}
      <section className="bg-paper text-ink py-20 md:py-28">
        <div className="wrap-wide grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:items-center">
          <div>
            <p className="eyebrow text-armor-strong tick mb-4">Our story</p>
            <h2 className="display-xl text-ink">
              We coat floors the way we&apos;d want ours done.
            </h2>
            <div className="mt-6 space-y-5 body text-ink-2">
              <p>
                Armor started in 2019 with a simple idea: do the prep right, use
                the right system, and stand behind the work. Omar and his crew
                have carried that through more than 500 floors since, from
                single-car garages to grocery stores and 100-year-old basements.
              </p>
              <p>
                We are not the biggest outfit in West Michigan, and that is the
                point. When you hire Armor, you get the people who actually grind
                the slab and roll the coating, not a sales rep and a
                subcontractor you never meet. We show up, we communicate, and we
                finish to the price and timeline we quoted.
              </p>
              <p>
                It has earned us an A+ with the BBB and a 5.0 rating on Google
                across 24 reviews. We would rather let the work, and the people
                who walk on it, do the talking.
              </p>
            </div>
          </div>

          <Reveal as="figure" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden border border-line-light">
              <Image
                src="/photos/metallic-orange-hero.jpg"
                alt="Marbled metallic epoxy floor completed by Armor Floors Systems"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-armor text-white p-5 max-w-[14rem] hidden sm:block">
              <div className="display-md leading-none">Since 2019</div>
              <div className="font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.14em] mt-1.5">
                family-owned, West Michigan
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* stats */}
      <section className="bg-coal border-y border-line">
        <div className="wrap-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-line">
            {stats.map((s) => (
              <div key={s.label} className="px-5 py-8 md:py-10 text-center">
                <div className="display-lg text-white">{s.value}</div>
                <div className="font-[family-name:var(--font-mono)] text-[0.74rem] uppercase tracking-[0.14em] text-armor mt-2">
                  {s.label}
                </div>
                <div className="small text-steel-500 mt-1">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* values / why us */}
      <section className="bg-void steel-grain py-20 md:py-28">
        <div className="wrap-wide">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow text-steel-400 tick mb-4">Why Armor</p>
            <h2 className="display-xl text-white">
              The standard, in four parts.
            </h2>
          </div>

          <div className="grid gap-px bg-line border border-line md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={(i % 2) * 80} className="h-full">
                <div className="bg-steel-900 p-8 h-full">
                  <div className="font-[family-name:var(--font-mono)] text-armor text-[0.8rem] tracking-[0.2em]">
                    0{i + 1}
                  </div>
                  <h3 className="display-md text-white mt-3">{v.t}</h3>
                  <p className="body text-steel-400 mt-3">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span className="bg-armor/12 border border-armor/30 text-armor px-4 py-2 font-[family-name:var(--font-mono)] text-[0.76rem] uppercase tracking-wide">
              0% financing available
            </span>
            <span className="body text-steel-400">
              Spread the cost across an affordable plan. Ask us how when you call{" "}
              <a href={site.phoneHref} className="text-steel-200 hover:text-white">
                {site.phone}
              </a>
              .
            </span>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
