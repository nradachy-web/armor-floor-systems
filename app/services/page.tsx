import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Floor Coating Services — Epoxy, Garage & Polished Concrete",
  description:
    "Epoxy floor coatings, polyaspartic garage floors, concrete polishing, chemical-resistant systems, and concrete repair across Grand Rapids and West Michigan. Family-owned, 5.0 on Google.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            What we
            <br />
            <span className="text-armor">coat.</span>
          </>
        }
        lead="Five floor systems, one standard of prep. From a single garage to a 40,000 square foot warehouse, we grind it down, build it up, and seal it to last."
        photo="/photos/metallic-silver-1.jpg"
      />

      <section className="bg-void steel-grain">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <div
              key={s.slug}
              className="border-t border-line first:border-t-0"
            >
              <div className="wrap-wide py-16 md:py-24">
                <div
                  className={`grid gap-10 lg:gap-16 lg:grid-cols-2 lg:items-center ${
                    flip ? "lg:[&>figure]:order-last" : ""
                  }`}
                >
                  <Reveal as="figure" className="relative">
                    <div className="relative aspect-[4/3] overflow-hidden border border-line-2">
                      <Image
                        src={s.photo}
                        alt={s.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-4 left-5 bg-armor text-white px-4 py-2 hidden sm:block">
                      <span className="font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.14em]">
                        0{i + 1}
                      </span>
                    </div>
                  </Reveal>

                  <div>
                    <p className="eyebrow text-armor tick mb-4">{s.short}</p>
                    <h2 className="display-lg text-white">{s.name}</h2>
                    <p className="body text-steel-300 mt-5">{s.detail}</p>

                    <ul className="mt-7 grid gap-2.5">
                      {s.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 body text-steel-300"
                        >
                          <span className="mt-2 plate-rule w-4 shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/services/${s.slug}`}
                      className="group mt-8 inline-flex items-center gap-2 font-[family-name:var(--font-display)] font-bold uppercase text-[0.9rem] tracking-wide text-white hover:text-armor transition-colors"
                    >
                      Learn more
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
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <CTA />
    </>
  );
}
