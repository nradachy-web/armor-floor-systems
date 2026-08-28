import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-void border-t border-line steel-grain">
      <div className="wrap-wide py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo variant="light" />
            <p className="body text-steel-400 mt-5 max-w-xs">
              Epoxy, polyaspartic, and polished-concrete floor systems built to outlast the
              building. Family-owned, serving West Michigan since {site.founded}.
            </p>
            <div className="flex items-center gap-2 mt-6">
              <span className="eyebrow text-armor">5.0★ Google</span>
              <span className="text-steel-600">·</span>
              <span className="eyebrow text-steel-400">A+ BBB</span>
            </div>
          </div>

          <div>
            <h3 className="eyebrow text-steel-500 mb-5">Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="small text-steel-300 hover:text-white transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-steel-500 mb-5">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="small text-steel-300 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/gallery" className="small text-steel-300 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="/service-area" className="small text-steel-300 hover:text-white transition-colors">Service Area</Link></li>
              <li><Link href="/contact" className="small text-steel-300 hover:text-white transition-colors">Free Estimate</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-steel-500 mb-5">Get in touch</h3>
            <ul className="space-y-3 small text-steel-300">
              <li>
                <a href={site.phoneHref} className="hover:text-white transition-colors">{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white transition-colors break-all">{site.email}</a>
              </li>
              <li className="text-steel-400">{site.cityLine}</li>
              <li className="text-steel-400">{site.hours}</li>
              <li className="pt-2">
                <span className="inline-block bg-armor/10 border border-armor/30 text-armor px-3 py-1 small">
                  0% financing available
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="small text-steel-500">
            © {site.founded}-2026 {site.name}. All rights reserved.
          </p>
          <a
            href="https://modernapexstrategies.com"
            target="_blank"
            rel="noopener"
            className="font-[family-name:var(--font-mono)] text-[0.72rem] text-steel-600 hover:text-steel-300 transition-colors"
          >
            Website &amp; marketing by Modern Apex Strategies
          </a>
        </div>
      </div>
    </footer>
  );
}
