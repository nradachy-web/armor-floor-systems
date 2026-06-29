import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { services, site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative bg-void steel-grain min-h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-coal/60 to-void" />
      <div className="relative wrap-wide py-32 w-full">
        <div className="max-w-2xl">
          <p className="eyebrow text-steel-400 tick mb-6">Error 404</p>
          <h1 className="display-2xl text-white">
            This floor
            <br />
            <span className="text-armor">doesn&apos;t exist.</span>
          </h1>
          <p className="lead text-steel-300 mt-7 max-w-lg">
            The page you were after has moved or never existed. Let&apos;s get you back on solid
            ground.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-9">
            <Button href="/" variant="primary">
              Back to Home
            </Button>
            <Button href="/contact" variant="outline">
              Get a Free Estimate
            </Button>
          </div>

          <div className="mt-14 border-t border-line pt-8">
            <p className="eyebrow text-steel-500 mb-5">Our floor systems</p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[0.92rem] text-steel-200 hover:text-armor transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <p className="font-[family-name:var(--font-mono)] text-[0.8rem] text-steel-500 mt-10">
            Or call us at{" "}
            <a href={site.phoneHref} className="text-steel-200 hover:text-white">
              {site.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
