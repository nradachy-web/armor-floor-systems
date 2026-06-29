import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { n: "01", t: "Grind & Prep", d: "We diamond-grind the slab to a clean, open profile so the coating actually bonds — no shortcuts, no peeling later." },
  { n: "02", t: "Repair & Level", d: "Cracks patched, spalls filled, low spots leveled. Most great floors are won here, before any color goes down." },
  { n: "03", t: "Build the System", d: "Base coat, your flake or metallic broadcast, and a high-build body — laid down tight, edge to edge." },
  { n: "04", t: "Seal & Cure", d: "A clear topcoat locks it in for years of easy-clean, hot-tire-proof, water-proof service." },
];

export function Process() {
  return (
    <section className="bg-coal py-20 md:py-28 border-y border-line">
      <div className="wrap-wide grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow text-steel-400 tick mb-4">How we work</p>
          <h2 className="display-xl text-white">Built right from the slab up.</h2>
          <p className="lead text-steel-300 mt-5 max-w-lg">
            A floor is only as good as the prep underneath it. Here&apos;s the order we never skip.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-px bg-line border border-line">
            {steps.map((s) => (
              <div key={s.n} className="bg-steel-900 p-6">
                <div className="font-[family-name:var(--font-mono)] text-armor text-[0.8rem] tracking-[0.2em]">{s.n}</div>
                <h3 className="display-md text-white mt-2">{s.t}</h3>
                <p className="body text-steel-400 mt-2">{s.d}</p>
              </div>
            ))}
          </div>

          <p className="mt-7 inline-flex items-center gap-3 text-steel-300">
            <span className="bg-armor/12 border border-armor/30 text-armor px-3 py-1.5 font-[family-name:var(--font-mono)] text-[0.74rem] uppercase tracking-wide">
              0% financing
            </span>
            <span className="body text-steel-400">Spread the cost — ask us about plans.</span>
          </p>
        </div>

        <Reveal className="relative">
          <div className="relative aspect-[4/5] border border-line-2 overflow-hidden">
            <Image
              src="/photos/commercial-corridor-1.jpg"
              alt="Polished concrete commercial corridor by Armor Floors Systems"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-armor text-white p-5 max-w-[14rem] hidden sm:block">
            <div className="display-md leading-none">500+</div>
            <div className="font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.14em] mt-1.5">
              residential & commercial floors
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
