"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { gallery } from "@/lib/site";

type Item = (typeof gallery)[number];

// Preferred display order for the filter pills; only categories that actually
// exist in the data get rendered.
const CAT_ORDER = [
  "Metallic",
  "Color Flake",
  "Garage",
  "Commercial",
  "Industrial",
  "Concrete",
  "Solid Color",
  "Residential",
];

export function GalleryGrid() {
  const cats = useMemo(() => {
    const present = new Set(gallery.map((g) => g.cat));
    const ordered = CAT_ORDER.filter((c) => present.has(c));
    return ["All", ...ordered];
  }, []);

  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<Item | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? gallery : gallery.filter((g) => g.cat === active)),
    [active]
  );

  const close = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close]);

  return (
    <>
      {/* filter pills */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {cats.map((c) => {
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={on}
              className={`font-[family-name:var(--font-mono)] text-[0.76rem] uppercase tracking-[0.12em] px-4 py-2.5 border transition-colors ${
                on
                  ? "bg-armor border-armor text-white"
                  : "border-line-2 text-steel-300 hover:border-steel-400 hover:text-white"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* grid */}
      <div className="grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((g) => (
          <button
            key={g.src}
            type="button"
            onClick={() => setLightbox(g)}
            className="group relative aspect-[4/3] overflow-hidden bg-steel-900 text-left"
            aria-label={`View ${g.alt}`}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute bottom-3 left-4 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-[0.14em] text-white opacity-0 group-hover:opacity-100 transition-opacity">
              {g.cat}
            </span>
          </button>
        ))}
      </div>

      {/* lightbox */}
      {lightbox ? (
        <div
          className="fixed inset-0 z-[60] bg-void/95 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-5 right-5 z-10 w-11 h-11 flex items-center justify-center border border-line-2 text-steel-300 hover:text-white hover:border-armor transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <div
            className="relative w-full max-w-5xl aspect-[16/10]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <div className="absolute -bottom-8 left-0 font-[family-name:var(--font-mono)] text-[0.74rem] uppercase tracking-[0.14em] text-steel-400">
              {lightbox.cat} · {lightbox.alt}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
