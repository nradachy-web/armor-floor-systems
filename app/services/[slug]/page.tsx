import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/ui/Reveal";
import { services, gallery } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Params = { slug: string };

/** Map a service slug to the most relevant gallery categories for the photo strip. */
const relatedCats: Record<string, string[]> = {
  "epoxy-floor-coatings": ["Metallic", "Color Flake", "Solid Color"],
  "garage-floor-coatings": ["Garage", "Color Flake"],
  "concrete-polishing": ["Commercial"],
  "chemical-resistant-coatings": ["Industrial", "Commercial"],
  "concrete-repair-resurfacing": ["Concrete", "Residential"],
};

function relatedPhotos(slug: string, exclude: string) {
  const cats = relatedCats[slug] ?? [];
  const picks = gallery.filter((g) => cats.includes(g.cat) && g.src !== exclude);
  // de-dupe by src, cap at 3
  const seen = new Set<string>();
  const out: typeof gallery[number][] = [];
  for (const p of picks) {
    if (seen.has(p.src)) continue;
    seen.add(p.src);
    out.push(p);
    if (out.length === 3) break;
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: `${service.name} in Grand Rapids & West Michigan`,
    description: service.blurb,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== slug);
  const photos = relatedPhotos(slug, service.photo);

  return (
    <>
      <PageHero
        eyebrow={service.short}
        title={service.name}
        lead={service.blurb}
        photo={service.photo}
      />

      {/* detail + spec ticks */}
      <section className="bg-void steel-grain py-16 md:py-24 border-t border-line">
        <div className="wrap-wide grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-steel-400 tick mb-5">The system</p>
            <p className="lead text-steel-200">{service.detail}</p>

            <div className="mt-10 grid gap-px bg-line border border-line sm:grid-cols-1">
              {service.bullets.map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-4 bg-steel-900 px-6 py-5"
                >
                  <span className="plate-rule w-5 shrink-0" />
                  <span className="font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[0.95rem] text-white">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Built for */}
          <div>
            <div className="border border-line bg-coal p-7">
              <p className="eyebrow text-armor mb-5">Built for</p>
              <ul className="flex flex-wrap gap-2.5">
                {service.forSpaces.map((sp) => (
                  <li
                    key={sp}
                    className="font-[family-name:var(--font-mono)] text-[0.78rem] uppercase tracking-[0.08em] text-steel-300 border border-line-2 px-3.5 py-2"
                  >
                    {sp}
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-6 border-t border-line">
                <p className="body text-steel-400">
                  Not sure this is the right floor for your space? Tell us about it
                  and we&apos;ll give you an honest recommendation.
                </p>
                <Link
                  href="/contact"
                  className="group mt-5 inline-flex items-center gap-2 font-[family-name:var(--font-display)] font-bold uppercase text-[0.9rem] tracking-wide text-white hover:text-armor transition-colors"
                >
                  Get a free estimate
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

        {/* related photo strip */}
        {photos.length > 0 ? (
          <div className="wrap-wide mt-14">
            <p className="eyebrow text-steel-500 mb-5">Recent work</p>
            <div className="grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p, i) => (
                <Reveal key={p.src} delay={i * 80}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-steel-900 group">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
            <Link
              href="/gallery"
              className="group mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[0.8rem] uppercase tracking-[0.14em] text-steel-300 hover:text-white transition-colors"
            >
              See the full gallery
              <svg
                width="16"
                height="16"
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
        ) : null}
      </section>

      {/* other services */}
      <section className="bg-coal py-16 md:py-20 border-t border-line">
        <div className="wrap-wide">
          <p className="eyebrow text-steel-400 tick mb-6">More floor systems</p>
          <div className="grid gap-px bg-line border border-line md:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="group flex items-center justify-between gap-4 bg-steel-900 hover:bg-steel-800 transition-colors px-6 py-6"
              >
                <div>
                  <h3 className="display-md text-white group-hover:text-armor transition-colors">
                    {o.name}
                  </h3>
                  <p className="font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.1em] text-steel-500 mt-1.5">
                    {o.short}
                  </p>
                </div>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 text-steel-500 group-hover:text-armor transition-all group-hover:translate-x-1"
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
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
