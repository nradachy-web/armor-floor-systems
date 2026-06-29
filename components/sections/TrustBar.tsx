import { stats } from "@/lib/site";

export function TrustBar() {
  return (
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
  );
}
