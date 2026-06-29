import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { finishes } from "@/lib/site";

export function Finishes() {
  return (
    <section className="bg-paper text-ink py-20 md:py-28">
      <div className="wrap-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow text-armor-strong tick mb-4">The Finishes</p>
            <h2 className="display-xl text-ink">Pick your floor. We do the rest.</h2>
          </div>
          <p className="body text-muted max-w-sm md:text-right">
            Every system starts with a proper grind and ends with a sealed, easy-clean surface.
            The look is yours to choose.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {finishes.map((f, i) => (
            <Reveal key={f.name} delay={i * 90}>
              <div className="group bg-surface border border-line-light overflow-hidden h-full">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={f.photo}
                    alt={`${f.name} epoxy floor finish`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                  <h3 className="absolute bottom-4 left-5 display-md text-white">{f.name}</h3>
                </div>
                <p className="body text-muted p-6">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
