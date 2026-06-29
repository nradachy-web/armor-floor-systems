import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Service Area — Grand Rapids & West Michigan Floor Coatings",
  description:
    "Armor Floors Systems installs epoxy, garage, and polished concrete floors across Grand Rapids, Rockford, Belmont, Comstock Park, Muskegon, Holland, and Central Michigan.",
};

const localAreas = [
  {
    city: "Grand Rapids",
    body: "Our home turf. From Heritage Hill basements to East Beltline garages and downtown retail floors, we have coated just about every kind of slab Grand Rapids has. Epoxy, metallic, polished concrete, and concrete repair, all done with the prep work that makes a coating actually last.",
  },
  {
    city: "Rockford",
    body: "We are based in the Rockford area, so it is about as local as it gets. Garage floor coatings, basement systems, patios, and ramps for Rockford and Cedar Springs homeowners, plus polished concrete for the local shops and warehouses.",
  },
  {
    city: "Belmont & Comstock Park",
    body: "A quick run up US 131. Belmont and Comstock Park get the same one-day polyaspartic garage installs, color-flake basements, and chemical-resistant industrial coatings we do anywhere else, with no travel surcharge games.",
  },
  {
    city: "Muskegon",
    body: "On the lakeshore, salt and moisture are hard on concrete. Our UV-stable garage coatings and sealed epoxy systems shrug off road salt and water, so Muskegon garages and basements stay clean and dry year round.",
  },
  {
    city: "Holland",
    body: "Holland homeowners and businesses get the full Armor menu: decorative metallic and flake epoxy for showpiece spaces, durable solid-color systems for work areas, and polished concrete for retail and commercial floors.",
  },
  {
    city: "Lansing & Kalamazoo",
    body: "Our reach runs into Central and Southwest Michigan. For larger commercial and industrial jobs in the Lansing and Kalamazoo areas, including polished concrete and chemical-resistant coatings, we are glad to make the trip. Give us a call to confirm scheduling.",
  },
];

export default function ServiceAreaPage() {
  return (
    <>
      <PageHero
        eyebrow="Where we work"
        title={
          <>
            All over
            <br />
            <span className="text-armor">West Michigan.</span>
          </>
        }
        lead="Based in Rockford and Grand Rapids, serving five counties and counting across West and Central Michigan. If your floor is in our area, we want to coat it."
        photo="/photos/commercial-corridor-2.jpg"
      />

      {/* reuse the homepage ServiceArea band (city pills + blurb) */}
      <ServiceArea />

      {/* per-city local SEO copy */}
      <section className="bg-coal py-20 md:py-28 border-t border-line">
        <div className="wrap-wide">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow text-steel-400 tick mb-4">By the city</p>
            <h2 className="display-xl text-white">
              Local floors, local crew.
            </h2>
            <p className="lead text-steel-300 mt-5">
              The same standard everywhere we go. Here is a closer look at the
              communities we serve most.
            </p>
          </div>

          <div className="grid gap-px bg-line border border-line md:grid-cols-2">
            {localAreas.map((a, i) => (
              <Reveal key={a.city} delay={(i % 2) * 80} className="h-full">
                <div className="bg-steel-900 p-8 h-full">
                  <p className="eyebrow text-armor tick mb-4">{a.city}</p>
                  <p className="body text-steel-300">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="body text-steel-500 mt-10 max-w-2xl">
            Don&apos;t see your town? We cover a lot of ground in West and
            Central Michigan. Call us and we&apos;ll let you know if you&apos;re
            in range, no obligation.
          </p>
        </div>
      </section>

      <CTA />
    </>
  );
}
