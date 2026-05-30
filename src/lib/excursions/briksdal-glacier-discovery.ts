import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

const title = "Briksdal Glacier Discovery from Nordfjordeid";

export const briksdalGlacierDiscoveryExcursion: ExcursionData = {
  slug: "briksdal-glacier-discovery",
  path: "/excursions/briksdal-glacier-discovery",
  title,
  headline: `${title} for Cruise Passengers`,
  lead: "The headline full-day nature tour from Nordfjordeid with Briksdal Glacier, a scenic drive through Nordfjord, Hornindal Lake, Olden and Loen region scenery, glacier lake viewpoints, and waterfalls.",
  metaTitle: title,
  metaDescription:
    "Headline Nordfjordeid shore excursion to Briksdal Glacier via Hornindal Lake and Nordfjord scenery. Approx. 6 hours 30 minutes, best for nature lovers and first-time visitors.",
  heroImage: siteImages.briksdalTour,
  heroImageAlt: imageAlts.briksdalTourCard,
  heroBadge: "Headline Nordfjordeid shore excursion",
  summary: {
    duration: "Approx. 6 hours 30 minutes",
    meetingPoint: "Nordfjordeid village centre near cruise pier",
    returnReassurance:
      "Long-day timings built around typical six-to-eight-hour port calls",
    bestFor:
      "Nature lovers and first-time visitors who want the definitive Briksdal Glacier experience",
  },
  snapshotCards: [
    { label: "Highlights", value: "Briksdal Glacier, Hornindal Lake, waterfalls" },
    { label: "Activity level", value: "Moderate, walking at glacier viewpoints" },
    { label: "Port call fit", value: "Requires 6 to 8 hours ashore" },
    { label: "Scenery", value: "Nordfjord, Olden and Loen region valleys" },
  ],
  gallery: [
    { src: siteImages.briksdalGlacier, alt: imageAlts.briksdalGlacier },
    { src: siteImages.hornindalLake, alt: imageAlts.hornindalLake },
    { src: siteImages.briksdalWaterfall, alt: imageAlts.briksdalWaterfall },
    { src: siteImages.oldedalen, alt: imageAlts.oldedalen },
  ],
  highlights: [
    "Briksdal Glacier arm of Jostedalsbreen",
    "Scenic drive through Nordfjord with Hornindal Lake views",
    "Europe's deepest lake scenery where the route allows",
    "Olden and Loen region mountain and valley landscapes",
    "Glacier lake viewpoint and waterfall photo stops",
    "Cruise-friendly long-day departure and return timings",
  ],
  description: [
    "Briksdal Glacier is the signature reason many cruise passengers go ashore in Nordfjord country, and this discovery tour from Nordfjordeid combines the glacier terminus with the scenic drive that makes the journey as memorable as the destination.",
    "The route follows Nordfjord through Hornindalen and past Hornindalsvatnet before continuing toward Oldedalen, Loen, and the Briksdal valley. Waterfalls, farmhouses, and steep green mountains frame every stage of the day.",
    "Designed for cruise passengers with at least six hours ashore, this is the headline full-day nature tour for first-time visitors who want glacier scenery, lake viewpoints, and enough margin to return to ship on time.",
  ],
  included: [
    "Guided Briksdal Glacier discovery tour from Nordfjordeid",
    "Scenic drive via Hornindal Lake and Nordfjord valleys",
    "Glacier viewpoint walks with expert commentary",
    "Route paced for six-to-eight-hour port calls",
  ],
  notIncluded: [
    "Food, drinks, and personal purchases",
    "Optional gratuities",
    "Independent time beyond the tour schedule",
  ],
  timingAdvice: [
    "Best suited to port calls of six hours or more.",
    "Do not book on calls under six hours; choose village or waterfall tours instead.",
    "Keep 30 to 45 minutes before all aboard to reach the cruise pier.",
    "Weather can affect visibility at the glacier; pack waterproof layers.",
  ],
  faqs: [
    {
      question: "How far is Briksdal Glacier from Nordfjordeid cruise port?",
      answer:
        "The glacier is reached by a scenic drive through Nordfjord and Oldedalen country. The full tour including travel and glacier time runs approximately six and a half hours.",
    },
    {
      question: "Is this the best Nordfjordeid excursion for first-time visitors?",
      answer:
        "Yes, when you have six or more hours ashore. It is the headline full-day nature tour that combines Briksdal Glacier with Hornindal Lake and Nordfjord scenery.",
    },
    {
      question: "Does the tour pass Hornindal Lake?",
      answer:
        "Yes. The scenic drive includes Hornindalen and views of Hornindalsvatnet, one of Europe's deepest lakes, where the route allows.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Briksdal Glacier Discovery" },
  ],
  relatedLinks: [
    { label: "Mount Stranda Panoramic Views", href: "/excursions/mount-stranda-panoramic-views" },
    { label: "Private Nordfjordeid Highlights", href: "/excursions/private-nordfjordeid-highlights" },
    { label: "One day in Nordfjordeid", href: "/one-day-in-nordfjordeid" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Book this excursion",
  ctaTitle: "Ready to book your Briksdal Glacier discovery tour?",
  ctaText:
    "Experience Briksdal Glacier, Hornindal Lake scenery, and dramatic Nordfjord landscapes from Nordfjordeid.",
};
