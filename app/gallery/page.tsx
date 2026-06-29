import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Project Gallery — Epoxy, Metallic & Polished Concrete Floors",
  description:
    "Real Armor Floors Systems projects across West Michigan: metallic and color-flake epoxy, polished concrete, garage coatings, and industrial floors. Filter by finish.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="The Work"
        title={
          <>
            Floors we&apos;ve
            <br />
            <span className="text-armor">put down.</span>
          </>
        }
        lead="Real projects, real concrete. Garages, basements, retail, and industrial floors across Grand Rapids and West Michigan. Filter by finish to find your look."
        photo="/photos/metallic-orange-2.jpg"
      />

      <section className="bg-void steel-grain py-16 md:py-24 border-t border-line">
        <div className="wrap-wide">
          <GalleryGrid />
        </div>
      </section>

      <CTA />
    </>
  );
}
