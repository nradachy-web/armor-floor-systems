/**
 * Armor Floors Systems — single source of truth for site content.
 * Every fact here is verified from the live Google Business Profile, BBB, or the
 * client's current site (see /tmp/armor_assets/BRIEF.md). Items flagged CONFIRM in
 * the brief are set to the most defensible value and noted inline.
 */

export const site = {
  name: "Armor Floors Systems",
  shortName: "Armor",
  tagline: "Floors built like armor.",
  // Google-verified primary number. NOTE: the old site shows (616) 636-7375 — confirm
  // with the client which is current before domain cutover. Google/BBB/directories all
  // list the number below, so it is the safer default.
  phone: "(616) 262-0431",
  phoneHref: "tel:+16162620431",
  email: "armor1floors@gmail.com",
  // Service-area business; no public street address published (client to confirm).
  cityLine: "Grand Rapids · Rockford, MI",
  region: "West & Central Michigan",
  hours: "Mon–Fri 8:00a–5:00p",
  founded: 2019,
  domain: "armorfloorsystems.com",
  social: {
    facebook: "https://www.facebook.com/Armorfloorssystems/",
    google: "https://www.google.com/maps/place/Armor+Floors+Systems",
  },
} as const;

export const stats = [
  { value: "5.0★", label: "Google rating", sub: "24 reviews" },
  { value: "500+", label: "Projects coated", sub: "since 2019" },
  { value: "A+", label: "BBB rated", sub: "family-owned" },
  { value: "5", label: "Counties served", sub: "West MI" },
] as const;

/** Trust strip — short, scannable proof points. */
export const trustPoints = [
  "5.0★ on Google (24 reviews)",
  "A+ BBB rated",
  "Family-owned since 2019",
  "500+ floors completed",
  "0% financing available",
] as const;

export type Service = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  bullets: string[];
  photo: string;
  /** longer detail for the service page */
  detail: string;
  forSpaces: string[];
};

export const services: Service[] = [
  {
    slug: "epoxy-floor-coatings",
    name: "Epoxy Floor Coatings",
    short: "Color flake, metallic & solid color",
    blurb:
      "Seamless, ultra-durable epoxy systems for garages, basements, and commercial floors — in flake, metallic, or solid-color finishes.",
    bullets: ["Decorative color flake", "Marbled metallic", "Solid color high-build"],
    photo: "/photos/metallic-orange-hero.jpg",
    detail:
      "Our flagship system. We grind the slab to a clean profile, repair what needs it, then build up a seamless epoxy floor that bonds for the long haul. Choose a textured, slip-resistant color flake, a one-of-a-kind marbled metallic, or a clean solid color. Every floor is sealed with a clear topcoat for years of easy-clean service.",
    forSpaces: ["Garages", "Basements", "Showrooms", "Retail", "Commercial"],
  },
  {
    slug: "garage-floor-coatings",
    name: "Garage Floor Coatings",
    short: "Fast-cure polyaspartic & polyurea",
    blurb:
      "UV-stable polyaspartic and polyurea coatings — tougher, more abrasion-resistant, and often installed in a single day.",
    bullets: ["1-day installs", "UV-stable, won't yellow", "Hot-tire & chemical resistant"],
    photo: "/photos/garage-flake-1.jpg",
    detail:
      "Polyaspartic and polyurea top systems cure fast and stand up to hot tires, road salt, and sun without yellowing. It's the coating we reach for when you want your garage, porch, or patio back in service quickly without giving up durability. Pairs beautifully with a color-flake broadcast for grip and looks.",
    forSpaces: ["Garages", "Porches", "Patios", "Utility buildings"],
  },
  {
    slug: "concrete-polishing",
    name: "Concrete Polishing",
    short: "Ground & refined to a low-maintenance shine",
    blurb:
      "Mechanically ground and refined bare concrete — a hard, glossy, dust-free surface built for high-traffic commercial and retail floors.",
    bullets: ["Retail & warehouse ready", "Dust-free & low maintenance", "Grind, hone, polish"],
    photo: "/photos/polished-concrete-1.jpg",
    detail:
      "We refine your existing slab through progressive grinding and densifying into a smooth, light-reflective polish that shrugs off forklift traffic and mop buckets alike. The go-to floor for grocery, big-box retail, and warehouses that want a clean, durable surface with almost no upkeep.",
    forSpaces: ["Retail / grocery", "Warehouses", "Commercial", "Industrial"],
  },
  {
    slug: "chemical-resistant-coatings",
    name: "Chemical-Resistant Coatings",
    short: "Built for food & chemical processing",
    blurb:
      "Specialized coating systems for food-processing, chemical, and industrial environments that punish ordinary floors.",
    bullets: ["Food-safe systems", "Chemical & thermal-shock rated", "Urethane cement options"],
    photo: "/photos/chemical-resistant-1.jpg",
    detail:
      "When a floor faces caustics, acids, hot wash-downs, or constant moisture, a standard coating won't last. We spec chemical-resistant and urethane-cement systems engineered for food-processing plants, chemical facilities, and heavy industrial use — sealed, sanitary, and built to take abuse.",
    forSpaces: ["Food processing", "Industrial", "Medical", "Wash-down areas"],
  },
  {
    slug: "concrete-repair-resurfacing",
    name: "Concrete Repair & Resurfacing",
    short: "Patching, leveling, patios & ramps",
    blurb:
      "Crack repair, self-leveling, and full resurfacing of tired slabs — patios, steps, ramps, and basements brought back to life.",
    bullets: ["Crack & spall repair", "Self-leveling underlayment", "Patios, ramps & steps"],
    photo: "/photos/concrete-restain-1.jpg",
    detail:
      "Most great floors start with honest prep. We patch cracks and spalls, level uneven slabs with self-leveling underlayment, and resurface worn concrete so the finish that goes on top actually lasts. From a cracked patio and ADA ramps to a 100-year-old basement, we make the substrate right first.",
    forSpaces: ["Patios & steps", "Ramps", "Basements", "Driveways"],
  },
];

export const finishes = [
  {
    name: "Color Flake",
    desc: "Vinyl chips broadcast into the coating for a textured, slip-resistant, speckled finish. Our most popular look for garages and basements.",
    photo: "/photos/flake-basement-1.jpg",
  },
  {
    name: "Metallic",
    desc: "Pigmented resin troweled into marbled, swirling, high-gloss effects. No two floors are ever the same — a true showpiece.",
    photo: "/photos/metallic-orange-hero.jpg",
  },
  {
    name: "Solid Color",
    desc: "A single, uniform high-build color for a clean industrial look. Add texture for extra grip in work areas.",
    photo: "/photos/solid-color-1.jpg",
  },
];

export type Review = {
  name: string;
  text: string;
  project: string;
};

/** Verbatim, verified from the live Google profile (5.0 / 24). */
export const reviews: Review[] = [
  {
    name: "Stefan Schwartz",
    project: "Basement · color flake",
    text:
      "I cannot recommend these gentlemen enough. 10/10. Punctual, well prepped, worked hard, and finished down to the exact timeline and price point that was quoted. They literally left the place cleaner than how they found it.",
  },
  {
    name: "Tiffany Baker",
    project: "Basement · grind & seal",
    text:
      "Armor Floors did a great job grinding and sealing our basement floors. The guys are professional, reliable, communicative, and super helpful. They did the job in less time than expected, and the price was really fair.",
  },
  {
    name: "Alonzo Perez",
    project: "Garage · epoxy",
    text:
      "Omar and his crew gave me the fastest appointment for an estimate, and by far the best deal we could have hoped for. The epoxy floor is going to last longer than most people live, and I never have to worry about water damage.",
  },
  {
    name: "Ken Katerberg",
    project: "Concrete ramps & patio",
    text:
      "Armor did a very good job upgrading our concrete ramps and patio. Cracked concrete was patched, the entire surface was ground smooth, chip flakes were applied, and a clearcoat sealed it all.",
  },
  {
    name: "Mark Pawlak",
    project: "Porch & patio · polyaspartic",
    text:
      "We absolutely love Omar's work and how it transformed these areas. They applied a polyaspartic coating to the steps and floors of our porch and covered patio. Now everything looks cohesive, finished, and beautiful.",
  },
  {
    name: "Fred Clowney",
    project: "Historic Grand Rapids basement",
    text:
      "Armor transformed a beat-up, 115-year-old basement floor in a Heritage Hill house into a thing of beauty — a deep red surface that took grinding, two coats of epoxy, and a urethane top coat.",
  },
];

export const serviceArea = {
  primary: ["Grand Rapids", "Rockford", "Belmont", "Comstock Park", "Rockford", "Cedar Springs"],
  cities: [
    "Grand Rapids",
    "Rockford",
    "Belmont",
    "Comstock Park",
    "Cedar Springs",
    "Muskegon",
    "Holland",
    "Lansing",
    "Kalamazoo",
    "Grand Haven",
    "Traverse City",
  ],
  blurb:
    "Based in the Rockford / Grand Rapids area and serving West and Central Michigan — five counties and counting.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/service-area", label: "Service Area" },
  { href: "/contact", label: "Get a Quote" },
];

/** Gallery — curated real project photos with simple categories for filtering. */
export const gallery = [
  { src: "/photos/metallic-orange-hero.jpg", cat: "Metallic", alt: "Orange and black marbled metallic epoxy floor" },
  { src: "/photos/metallic-orange-2.jpg", cat: "Metallic", alt: "Metallic epoxy floor, alternate angle" },
  { src: "/photos/metallic-silver-1.jpg", cat: "Metallic", alt: "Silver and black metallic epoxy floor" },
  { src: "/photos/metallic-1.jpg", cat: "Metallic", alt: "Metallic epoxy finish" },
  { src: "/photos/flake-basement-1.jpg", cat: "Color Flake", alt: "Color-flake basement floor" },
  { src: "/photos/garage-flake-1.jpg", cat: "Garage", alt: "Color-flake garage floor" },
  { src: "/photos/garage-flake-2.jpg", cat: "Garage", alt: "Finished garage floor coating" },
  { src: "/photos/garage-flake-3.jpg", cat: "Garage", alt: "Garage floor with flake broadcast" },
  { src: "/photos/garage-1.jpg", cat: "Garage", alt: "Coated garage floor" },
  { src: "/photos/project-1.jpg", cat: "Residential", alt: "Finished epoxy floor project" },
  { src: "/photos/project-2.jpg", cat: "Residential", alt: "Finished floor coating project" },
  { src: "/photos/project-3.jpg", cat: "Residential", alt: "Completed floor project" },
  { src: "/photos/project-4.jpg", cat: "Residential", alt: "Coated floor project" },
  { src: "/photos/commercial-grocery-hero.jpg", cat: "Commercial", alt: "Polished concrete retail / grocery floor" },
  { src: "/photos/polished-concrete-1.jpg", cat: "Commercial", alt: "Polished concrete commercial floor" },
  { src: "/photos/commercial-corridor-1.jpg", cat: "Commercial", alt: "Polished concrete institutional corridor" },
  { src: "/photos/commercial-corridor-2.jpg", cat: "Commercial", alt: "Commercial corridor floor" },
  { src: "/photos/chemical-resistant-1.jpg", cat: "Industrial", alt: "Chemical-resistant industrial coating" },
  { src: "/photos/chemical-resistant-2.jpg", cat: "Industrial", alt: "Industrial floor coating" },
  { src: "/photos/concrete-restain-1.jpg", cat: "Concrete", alt: "Resurfaced and restained concrete" },
  { src: "/photos/concrete-restain-2.jpg", cat: "Concrete", alt: "Refinished concrete floor" },
  { src: "/photos/solid-color-1.jpg", cat: "Solid Color", alt: "Solid-color coated floor with texture" },
];
