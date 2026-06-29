import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site";

export function ServicesPreview({
  heading = "What we coat",
  eyebrow = "Services",
}: {
  heading?: string;
  eyebrow?: string;
}) {
  return (
    <section className="bg-void py-20 md:py-28 steel-grain">
      <div className="wrap-wide">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow text-steel-400 tick mb-4">{eyebrow}</p>
          <h2 className="display-xl text-white">{heading}</h2>
        </div>

        <div className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3 border border-line">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 80} className="h-full">
              <Link
                href={`/services/${s.slug}`}
                className="group relative flex flex-col h-full bg-steel-900 hover:bg-steel-800 transition-colors p-7 min-h-[280px]"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden mb-6 border border-line">
                  <Image
                    src={s.photo}
                    alt={s.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="display-md text-white">{s.name}</h3>
                <p className="font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.12em] text-armor mt-1.5">
                  {s.short}
                </p>
                <p className="body text-steel-400 mt-3 grow">{s.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-[family-name:var(--font-display)] font-bold uppercase text-[0.82rem] tracking-wide text-steel-200 group-hover:text-armor transition-colors">
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}

          {/* fills the 6th grid cell + adds a conversion path */}
          <Reveal delay={160} className="h-full">
            <Link
              href="/contact"
              className="group relative flex flex-col justify-between h-full bg-armor hover:bg-armor-bright transition-colors p-7 min-h-[280px]"
            >
              <div>
                <p className="eyebrow text-white/70 mb-3">Not sure which floor?</p>
                <h3 className="display-lg text-white">Get a free, honest assessment.</h3>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-display)] font-bold uppercase text-[0.9rem] tracking-wide text-white">
                Start here
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
