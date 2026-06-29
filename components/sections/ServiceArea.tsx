import { serviceArea } from "@/lib/site";

export function ServiceArea() {
  const cities = Array.from(new Set(serviceArea.cities));
  return (
    <section className="bg-void py-20 md:py-24 border-t border-line">
      <div className="wrap-wide grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div>
          <p className="eyebrow text-steel-400 tick mb-4">Service Area</p>
          <h2 className="display-xl text-white">West Michigan&apos;s floor crew.</h2>
          <p className="lead text-steel-300 mt-5 max-w-md">{serviceArea.blurb}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {cities.map((c) => (
            <span
              key={c}
              className="font-[family-name:var(--font-mono)] text-[0.78rem] uppercase tracking-[0.08em] text-steel-300 border border-line-2 px-3.5 py-2 hover:border-armor hover:text-white transition-colors"
            >
              {c}
            </span>
          ))}
          <span className="font-[family-name:var(--font-mono)] text-[0.78rem] uppercase tracking-[0.08em] text-steel-500 px-3.5 py-2">
            + surrounding areas
          </span>
        </div>
      </div>
    </section>
  );
}
