import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

const title = "Mount Stranda and Panoramic Views from Nordfjordeid";

export const mountStrandaPanoramicViewsExcursion: ExcursionData = {
  slug: "mount-stranda-panoramic-views",
  path: "/excursions/mount-stranda-panoramic-views",
  title,
  headline: `${title} for Cruise Passengers`,
  lead: "A major viewpoint and scenic drive tour from Nordfjordeid with Hornindal Lake, Hornindalen valley, Hellesylt corridor scenery, Ljøen viewpoint, Mount Stranda panoramas, and coffee and waffles where available.",
  metaTitle: title,
  metaDescription:
    "Nordfjordeid shore excursion toward Mount Stranda with Hornindal Lake, Ljøen viewpoint and panoramic photography stops. Scenic drive tour for cruise passengers.",
  heroImage: siteImages.mountStrandaTour,
  heroImageAlt: imageAlts.mountStrandaTourCard,
  heroBadge: "Major viewpoint tour",
  summary: {
    duration: "Approx. 4 to 5 hours",
    meetingPoint: "Nordfjordeid village centre near cruise pier",
    returnReassurance:
      "Tour timings designed for typical four-to-six-hour port schedules",
    bestFor:
      "Passengers who want dramatic fjord and mountain panoramas without a full glacier day",
  },
  snapshotCards: [
    { label: "Highlights", value: "Hornindal Lake, Ljøen, Mount Stranda views" },
    { label: "Activity level", value: "Easy, short walks at viewpoints" },
    { label: "Refreshments", value: "Coffee and waffles where available" },
    { label: "Port call fit", value: "Ideal for 4 to 6 hour visits when timing allows" },
  ],
  gallery: [
    { src: siteImages.ljoeenViewpoint, alt: imageAlts.ljoeenViewpoint },
    { src: siteImages.hornindalLake, alt: imageAlts.hornindalLake },
    { src: siteImages.nordfjordeidVillage, alt: imageAlts.nordfjordeidVillage },
  ],
  highlights: [
    "Hornindal Lake and Hornindalen valley scenic drive",
    "Hellesylt gateway scenery en route to viewpoints",
    "Ljøen viewpoint over fjord and mountain valleys",
    "Mount Stranda gondola-style mountain perspectives where included",
    "Coffee and waffles and panoramic photography stops",
  ],
  description: [
    "Mount Stranda and the surrounding Sunnmøre Alps deliver dramatic viewpoints reachable on a scenic drive from Nordfjordeid. This tour layers fjord-level driving with elevated gondola-style ascents where the route includes them.",
    "The route crosses Hornindalen and follows scenic roads toward Hellesylt and Ljøen, where steep valley walls and deep fjord waters create classic Norwegian photo opportunities. Mountain visibility is weather-dependent. This site does not invent clear-day Geiranger panoramas from every stop.",
    "Designed for cruise passengers with four to six hours ashore when ship timing allows, this is the major viewpoint tour for travellers who want mountain scenery, gentle activity, and enough margin to return to the pier on schedule.",
  ],
  included: [
    "Guided Mount Stranda panoramic tour from Nordfjordeid",
    "Scenic drive via Hornindal Lake and Ljøen viewpoint",
    "Gondola-style mountain ascent where included on the route",
    "Coffee and waffles where available",
    "Route paced for typical cruise port timings",
  ],
  notIncluded: [
    "Food, drinks, and personal purchases beyond included refreshments",
    "Optional gratuities",
    "Independent time beyond the tour schedule",
  ],
  timingAdvice: [
    "Best suited to port calls of four to six hours when margins are confirmed.",
    "Confirm your all-aboard time before booking; mountain roads need buffer.",
    "Keep 30 to 45 minutes before all aboard to reach the cruise pier.",
    "Visibility at viewpoints is weather-dependent; pack layers.",
  ],
  faqs: [
    {
      question: "How long is the Mount Stranda tour from Nordfjordeid?",
      answer:
        "Most departures run approximately four to five hours, including scenic driving, viewpoint stops, and refreshment time where available.",
    },
    {
      question: "What views can I expect?",
      answer:
        "Expect Nordfjord mountain and valley panoramas when weather allows. Treat any marketed distant fjord views as route- and weather-dependent, not as a guaranteed outcome from this pier.",
    },
    {
      question: "Is this suitable for shorter port calls?",
      answer:
        "It fits best when you have at least four hours ashore with confirmed return margins. Very short calls should focus on village and Viking heritage time.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Mount Stranda and Panoramic Views" },
  ],
  relatedLinks: [
    { label: "Briksdal Glacier Discovery", href: "/excursions/briksdal-glacier-discovery" },
    { label: "Private Nordfjordeid Highlights", href: "/excursions/private-nordfjordeid-highlights" },
    { label: "Nordfjordeid port guide", href: "/nordfjordeid-port-guide" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Explore this excursion",
  ctaTitle: "Ready to explore Mount Stranda panoramic views?",
  ctaText:
    "Compare Hornindal Lake and Ljøen viewpoints with Viking heritage and shorter countryside options from Nordfjordeid.",
};
