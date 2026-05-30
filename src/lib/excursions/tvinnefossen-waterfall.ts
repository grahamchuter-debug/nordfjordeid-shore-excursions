import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

const title = "Tvinnefossen Waterfall and Scenic Countryside";

export const tvinnefossenWaterfallExcursion: ExcursionData = {
  slug: "tvinnefossen-waterfall",
  path: "/excursions/tvinnefossen-waterfall",
  title,
  headline: `${title} from Nordfjordeid for Cruise Passengers`,
  lead: "The short scenic waterfall option from Nordfjordeid with Tvinnefossen Waterfall, countryside scenery, photo stops, and a gentle nature experience for passengers who want scenery without a long full-day trip.",
  metaTitle: `${title} from Nordfjordeid`,
  metaDescription:
    "Short Nordfjordeid shore excursion to Tvinnefossen Waterfall with scenic countryside and photo stops. Gentle nature experience for 3 to 4 hour port calls.",
  heroImage: siteImages.tvinnefossenTour,
  heroImageAlt: imageAlts.tvinnefossenTourCard,
  heroBadge: "Short scenic waterfall option",
  summary: {
    duration: "Approx. 3 to 3.5 hours",
    meetingPoint: "Nordfjordeid village centre near cruise pier",
    returnReassurance:
      "Coach timings designed for three-to-four-hour port schedules",
    bestFor:
      "Passengers who want waterfall and countryside scenery without a full glacier day",
  },
  snapshotCards: [
    { label: "Highlights", value: "Tvinnefossen Waterfall, countryside views" },
    { label: "Activity level", value: "Easy, gentle nature experience" },
    { label: "Port call fit", value: "Ideal for 3 to 4 hour visits" },
    { label: "Experience", value: "Photo stops and scenic driving" },
  ],
  gallery: [
    { src: siteImages.tvinnefossen, alt: imageAlts.tvinnefossen },
    { src: siteImages.hornindalLake, alt: imageAlts.hornindalLake },
    { src: siteImages.nordfjordeidVillage, alt: imageAlts.nordfjordeidVillage },
    { src: siteImages.oldedalen, alt: imageAlts.oldedalen },
  ],
  highlights: [
    "Tvinnefossen Waterfall in the Nordfjord countryside",
    "Scenic drive through valleys and farmland",
    "Photo stops at waterfall and countryside viewpoints",
    "Gentle nature experience without strenuous hiking",
    "Shorter format than full-day glacier tours",
    "Cruise-friendly return timings to Nordfjordeid pier",
  ],
  description: [
    "Tvinnefossen offers a classic Norwegian waterfall experience within a manageable half-day format from Nordfjordeid. This tour suits passengers who want green valleys, cascading water, and photo opportunities without committing to a six-hour glacier excursion.",
    "The scenic drive passes Nordfjord countryside with farmhouses, forests, and mountain backdrops that define the region's calmer character. At the waterfall, short walks and viewpoint stops provide enough time for photography and fresh air before returning to the village.",
    "Designed for three-to-four-hour port calls, this is the gentle nature option recommended in the Cruise Smart Planner alongside Viking heritage walks when your ship schedule sits in the short-but-usable window.",
  ],
  included: [
    "Guided Tvinnefossen waterfall and countryside tour",
    "Scenic drive with photo stops",
    "Commentary on local landscape and Nordfjord scenery",
    "Route paced for three-to-four-hour port calls",
  ],
  notIncluded: [
    "Food, drinks, and personal purchases",
    "Optional gratuities",
    "Independent time beyond the tour schedule",
  ],
  timingAdvice: [
    "Best suited to port calls of three to four hours.",
    "Confirm your all-aboard time before booking countryside routes.",
    "Keep 30 to 45 minutes before all aboard to reach the cruise pier.",
    "Rain can enhance waterfall flow; pack a light waterproof layer.",
  ],
  faqs: [
    {
      question: "How far is Tvinnefossen from Nordfjordeid cruise port?",
      answer:
        "The waterfall is reached by a scenic countryside drive from Nordfjordeid village. The full tour runs approximately three to three and a half hours including travel and photo stops.",
    },
    {
      question: "Is this better than Briksdal Glacier on a short call?",
      answer:
        "Yes, when you have under four hours ashore. Briksdal Glacier requires six or more hours; Tvinnefossen fits shorter schedules comfortably.",
    },
    {
      question: "What is the activity level?",
      answer:
        "Easy. Expect gentle walking at photo stops rather than extended hiking.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Tvinnefossen Waterfall" },
  ],
  relatedLinks: [
    { label: "Viking Heritage Village Walk", href: "/excursions/viking-heritage-village-walk" },
    { label: "Private Nordfjordeid Highlights", href: "/excursions/private-nordfjordeid-highlights" },
    { label: "One day in Nordfjordeid", href: "/one-day-in-nordfjordeid" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Book this excursion",
  ctaTitle: "Ready to visit Tvinnefossen Waterfall?",
  ctaText:
    "Enjoy gentle Nordfjord countryside scenery and waterfall photo stops on a cruise-friendly half-day tour.",
};
