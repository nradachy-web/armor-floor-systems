import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { reviews, site } from "@/lib/site";

export function Reviews({ limit }: { limit?: number }) {
  const list = limit ? reviews.slice(0, limit) : reviews;
  return (
    <section className="bg-surface text-ink py-20 md:py-28">
      <div className="wrap-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow text-armor-strong tick mb-4">Reviews</p>
            <h2 className="display-xl text-ink">Rated 5.0 by the people who walk on it.</h2>
          </div>
          <a
            href={site.social.google}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 shrink-0"
          >
            <Stars />
            <span className="font-[family-name:var(--font-mono)] text-[0.82rem] text-muted">
              5.0 · 24 reviews on Google
            </span>
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 80} className="h-full">
              <figure className="bg-paper border border-line-light p-7 h-full flex flex-col">
                <Stars />
                <blockquote className="body text-ink-2 mt-4 grow">“{r.text}”</blockquote>
                <figcaption className="mt-6 pt-5 border-t border-line-light">
                  <div className="font-[family-name:var(--font-display)] font-bold uppercase text-ink tracking-wide">
                    {r.name}
                  </div>
                  <div className="font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.1em] text-armor-strong mt-1">
                    {r.project}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
