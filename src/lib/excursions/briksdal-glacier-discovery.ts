import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

const title = "Briksdal Glacier Discovery from Nordfjordeid";

export const briksdalGlacierDiscoveryExcursion: ExcursionData = {
  slug: "briksdal-glacier-discovery",
  path: "/excursions/briksdal-glacier-discovery",
  title,
  headline: `${title} for Cruise Passengers`,
  lead: "A full-day nature day trip from the Nordfjordeid pier to Briksdal Glacier, with scenic Nordfjord driving, Hornindal Lake scenery, glacier lake viewpoints and waterfall photo stops.",
  metaTitle: title,
  metaDescription:
    "Day trip from Nordfjordeid cruise port to Briksdal Glacier via Hornindal Lake and Nordfjord scenery. Approx. 6 hours 30 minutes for nature lovers with confirmed long calls.",
  heroImage: siteImages.briksdalTour,
  heroImageAlt: imageAlts.briksdalTourCard,
  heroBadge: "Day trip from Nordfjordeid",
  summary: {
    duration: "Approx. 6 hours 30 minutes",
    meetingPoint: "Nordfjordeid village centre near cruise pier",
    returnReassurance:
      "Long-day timings built around typical six-to-eight-hour port calls",
    bestFor:
      "Nature lovers with a confirmed long call who want Briksdal Glacier as a day trip from Nordfjordeid",
  },
  snapshotCards: [
    { label: "Highlights", value: "Briksdal Glacier, Hornindal Lake, waterfalls" },
    { label: "Activity level", value: "Moderate, walking at glacier viewpoints" },
    { label: "Port call fit", value: "Requires 6 to 8 hours ashore" },
    { label: "Scenery", value: "Nordfjord valleys en route to Briksdal" },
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
    "Mountain and valley landscapes on the approach to Briksdal",
    "Glacier lake viewpoint and waterfall photo stops",
    "Cruise-friendly long-day departure and return timings from Nordfjordeid",
  ],
  description: [
    "Briksdal Glacier is a strong full-day nature outing for cruise passengers with enough hours ashore in Nordfjordeid. This discovery tour leaves from the Nordfjordeid pier and combines the glacier terminus with the scenic drive that makes the journey as memorable as the destination.",
    "The route follows Nordfjord through Hornindalen and past Hornindalsvatnet before continuing toward the Briksdal valley. Waterfalls, farmhouses and steep green mountains frame the day. This is a day trip from Nordfjordeid, not an Olden or Loen port product dressed as local village identity.",
    "Designed for cruise passengers with at least six hours ashore, this is the longer nature day trip when glacier scenery and lake viewpoints matter more than staying near Sagastad.",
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
        "Yes, when you have six or more hours ashore and want glacier scenery. It is the longer nature day trip from Nordfjordeid that combines Briksdal Glacier with Hornindal Lake and Nordfjord scenery.",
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
  bookingLabel: "Explore this excursion",
  ctaTitle: "Ready to explore a Briksdal day trip from Nordfjordeid?",
  ctaText:
    "Compare this longer glacier outing with Viking heritage and shorter countryside options on this site.",
};
