import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

const title = "Private Nordfjordeid Highlights Tour";

export const privateNordfjordeidHighlightsExcursion: ExcursionData = {
  slug: "private-nordfjordeid-highlights",
  path: "/excursions/private-nordfjordeid-highlights",
  title,
  headline: `${title} for Cruise Passengers`,
  lead: "The flexible private sightseeing option from Nordfjordeid with village time, Viking heritage, viewpoints, nearby waterfalls, and a pace tailored to families, couples, and small groups.",
  metaTitle: title,
  metaDescription:
    "Private Nordfjordeid highlights tour with flexible sightseeing, Viking heritage, viewpoints, and waterfalls. Best for families, couples, and small groups on varied port schedules.",
  heroImage: siteImages.privateHighlightsTour,
  heroImageAlt: imageAlts.privateHighlightsTourCard,
  heroBadge: "Flexible private option",
  summary: {
    duration: "Flexible, typically 3 to 6 hours",
    meetingPoint: "Nordfjordeid village centre near cruise pier",
    returnReassurance:
      "Private pacing built around your ship's timetable",
    bestFor:
      "Families, couples, and small groups who want a tailored Nordfjordeid day",
  },
  snapshotCards: [
    { label: "Format", value: "Private vehicle and flexible itinerary" },
    { label: "Highlights", value: "Village, Viking heritage, viewpoints, waterfalls" },
    { label: "Port call fit", value: "Adaptable from 3 to 8+ hours" },
    { label: "Best for", value: "Families, couples, small groups" },
  ],
  gallery: [
    { src: siteImages.nordfjordeidHarbour, alt: imageAlts.nordfjordeidHarbour },
    { src: siteImages.sagastadViking, alt: imageAlts.sagastadViking },
    { src: siteImages.tvinnefossen, alt: imageAlts.tvinnefossen },
    { src: siteImages.ljoeenViewpoint, alt: imageAlts.ljoeenViewpoint },
  ],
  highlights: [
    "Private sightseeing with flexible pace and routing",
    "Nordfjordeid village and harbour time",
    "Sagastad Viking heritage where your schedule allows",
    "Viewpoint and waterfall stops tailored to your interests",
    "Ideal for families, couples, and small groups",
    "Return-to-ship timing built into the private itinerary",
  ],
  description: [
    "A private highlights tour lets you shape your Nordfjordeid day around your ship's timetable and your group's interests. Combine village walks, Sagastad Viking heritage, countryside waterfalls, and scenic viewpoints in one flexible itinerary rather than a fixed group schedule.",
    "Private pacing suits mixed groups: families with children, couples who want photo stops, and small parties who prefer conversation with a dedicated guide. Your driver-guide adjusts routing based on weather, traffic, and how much time you want at each stop.",
    "This is the flexible private option highlighted across multiple Cruise Smart Planner tiers, from three-to-four-hour calls through full eight-plus-hour days when paired with longer scenic routes.",
  ],
  included: [
    "Private guided highlights tour from Nordfjordeid",
    "Flexible itinerary based on your port window",
    "Village, heritage, viewpoint, and waterfall options",
    "Route paced for your confirmed all-aboard time",
  ],
  notIncluded: [
    "Food, drinks, and personal purchases",
    "Optional gratuities",
    "Museum entry fees unless specified by operator",
  ],
  timingAdvice: [
    "Discuss your ship schedule when booking to confirm realistic stops.",
    "Three to four hours suits village, Viking heritage, and one countryside highlight.",
    "Six or more hours can add Mount Stranda or extended waterfall touring.",
    "Keep 30 to 45 minutes before all aboard as your final buffer.",
  ],
  faqs: [
    {
      question: "Can a private tour include Briksdal Glacier?",
      answer:
        "Briksdal Glacier requires a full six-plus-hour window and is usually booked as the dedicated glacier discovery tour. Private highlights focus on flexible village, heritage, and shorter scenic combinations.",
    },
    {
      question: "How many people can join a private tour?",
      answer:
        "Most operators accommodate small groups and families. Confirm vehicle size and pricing when booking for larger parties.",
    },
    {
      question: "Is this good for families with children?",
      answer:
        "Yes. Private pacing lets you shorten stops, skip strenuous sections, and focus on Viking heritage and gentle scenery that suits all ages.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Private Nordfjordeid Highlights" },
  ],
  relatedLinks: [
    { label: "Briksdal Glacier Discovery", href: "/excursions/briksdal-glacier-discovery" },
    { label: "Viking Heritage Village Walk", href: "/excursions/viking-heritage-village-walk" },
    { label: "Nordfjordeid port guide", href: "/nordfjordeid-port-guide" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Explore this excursion",
  ctaTitle: "Ready to explore your private Nordfjordeid tour?",
  ctaText:
    "Enjoy flexible private sightseeing with village charm, Viking heritage, and scenic Nordfjord highlights.",
};
