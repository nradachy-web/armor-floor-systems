import { site, services } from "@/lib/site";

/** LocalBusiness JSON-LD for rich results. Address omitted (service-area business);
 *  add streetAddress here if the client opts to publish one. */
export function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    description:
      "Epoxy, polyaspartic garage coatings, concrete polishing and resurfacing in Grand Rapids and West Michigan.",
    telephone: site.phone,
    email: site.email,
    url: `https://${site.domain}`,
    areaServed: "West Michigan",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rockford",
      addressRegion: "MI",
      addressCountry: "US",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "24",
    },
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name },
    })),
    sameAs: [site.social.facebook],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
