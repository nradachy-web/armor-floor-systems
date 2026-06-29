"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { nav, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-void/95 backdrop-blur border-b border-line" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="wrap-wide flex items-center justify-between h-[68px]">
        <Logo variant="light" />

        <nav className="hidden lg:flex items-center gap-7">
          {nav.slice(1, -1).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="font-[family-name:var(--font-mono)] text-[0.78rem] uppercase tracking-[0.14em] text-steel-300 hover:text-white ul-grow transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href={site.phoneHref}
            className="font-[family-name:var(--font-mono)] text-[0.82rem] text-steel-200 hover:text-white tracking-wide"
          >
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="bg-armor hover:bg-armor-bright text-white font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[0.82rem] px-5 py-2.5 transition-colors shadow-[0_2px_0_var(--color-armor-deep)]"
          >
            Free Estimate
          </Link>
        </div>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className={`block w-6 h-0.5 bg-white transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* mobile drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-void border-t border-line transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col px-6 py-8 gap-1">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="font-[family-name:var(--font-display)] uppercase text-2xl font-bold text-steel-200 hover:text-white py-3 border-b border-line"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="mt-6 bg-armor text-white text-center font-[family-name:var(--font-display)] font-bold uppercase tracking-wide py-4"
          >
            Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
