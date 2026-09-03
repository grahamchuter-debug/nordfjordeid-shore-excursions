import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

const title = "Nordfjordeid Viking Heritage and Village Walk";

export const vikingHeritageVillageWalkExcursion: ExcursionData = {
  slug: "viking-heritage-village-walk",
  path: "/excursions/viking-heritage-village-walk",
  title,
  headline: `${title} for Cruise Passengers`,
  lead: "The short-port cultural option through peaceful Nordfjordeid village, Sagastad Viking Centre and the Myklebust Ship theme, local harbour area, and an easy town walk suited to shorter cruise calls.",
  metaTitle: title,
  metaDescription:
    "Short Nordfjordeid shore excursion with Viking heritage at Sagastad, village walk, and harbour time. Easy activity level for shorter cruise port calls.",
  heroImage: siteImages.vikingHeritageTour,
  heroImageAlt: imageAlts.vikingHeritageTourCard,
  heroBadge: "Only at Nordfjordeid",
  heroHighlight: "viking",
  summary: {
    duration: "Approx. 2 to 2.5 hours",
    meetingPoint: "Nordfjordeid village centre near cruise pier",
    returnReassurance:
      "Compact timings designed for shorter port schedules",
    bestFor:
      "Passengers on shorter calls who want Viking heritage and peaceful village scenery",
  },
  snapshotCards: [
    { label: "Highlights", value: "Sagastad, Myklebust Ship, harbour walk" },
    { label: "Activity level", value: "Easy walking throughout" },
    { label: "Port call fit", value: "Ideal for under 3 to 4 hour visits" },
    { label: "Experience", value: "Historic, family-friendly village focus" },
  ],
  gallery: [
    { src: siteImages.sagastadViking, alt: imageAlts.sagastadViking },
    { src: siteImages.sagastadCentre, alt: imageAlts.sagastadCentre },
    { src: siteImages.nordfjordeidHarbour, alt: imageAlts.nordfjordeidHarbour },
    { src: siteImages.nordfjordeidVillage, alt: imageAlts.nordfjordeidVillage },
  ],
  highlights: [
    "Nordfjordeid village streets and peaceful harbour area",
    "Sagastad Viking Centre and Myklebust Ship heritage theme",
    "Local history and fjord-town atmosphere",
    "Easy walking suitable for families and all fitness levels",
    "Compact format for shorter cruise calls",
    "Cruise-friendly meeting point near the pier",
  ],
  description: [
    "Nordfjordeid combines a calm fjord-village atmosphere with one of Norway's most engaging Viking heritage sites. This walking tour keeps you close to the cruise pier while introducing Sagastad, the harbour, and the historic character that makes this port distinct from busier glacier gateways.",
    "Sagastad Viking Centre tells the story of the Myklebust Ship and the region's maritime past through exhibits and a striking ship replica. The village walk connects harbour viewpoints, local shops, and quiet streets that suit passengers who prefer a relaxed pace ashore.",
    "This is the ideal short-port option when you have under three or four hours in Nordfjordeid and want meaningful sightseeing without long mountain-road transfers.",
  ],
  included: [
    "Guided Nordfjordeid village and Viking heritage walk",
    "Sagastad Viking Centre visit where included on the route",
    "Harbour and town commentary",
    "Route paced for shorter cruise port timings",
  ],
  notIncluded: [
    "Food, drinks, and personal purchases",
    "Optional gratuities",
    "Museum entry fees if not included by operator",
  ],
  timingAdvice: [
    "Best suited to port calls under four hours.",
    "Disembark promptly on short calls to maximise village and Sagastad time.",
    "Keep 30 minutes before all aboard for a calm return to the pier.",
    "Combine with independent harbour time if your schedule allows.",
  ],
  faqs: [
    {
      question: "What is Sagastad at Nordfjordeid?",
      answer:
        "Sagastad Viking Centre showcases Viking heritage in Nordfjord, including the story of the Myklebust Ship with a full-scale replica and engaging exhibits.",
    },
    {
      question: "Is this tour suitable for very short port calls?",
      answer:
        "Yes. It is designed as the short-port cultural option with easy walking and compact timings near the cruise pier.",
    },
    {
      question: "What is the activity level?",
      answer:
        "Easy. Expect gentle walking on village streets and harbour paths rather than hiking or long coach transfers.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Viking Heritage and Village Walk" },
  ],
  relatedLinks: [
    { label: "Tvinnefossen Waterfall", href: "/excursions/tvinnefossen-waterfall" },
    { label: "Private Nordfjordeid Highlights", href: "/excursions/private-nordfjordeid-highlights" },
    { label: "Is Nordfjordeid worth visiting?", href: "/is-nordfjordeid-worth-visiting" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Explore this excursion",
  ctaTitle: "Ready to explore Nordfjordeid Viking heritage?",
  ctaText:
    "Discover Sagastad, the harbour, and peaceful fjord-village scenery on a cruise-friendly walk.",
};
