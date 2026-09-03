import { imageAlts, siteImages } from "@/lib/site-images";

export const siteConfig = {
  name: "Nordfjordeid Shore Excursions",
  url: "https://nordfjordeidshoreexcursions.com",
  locale: "en_GB",
  tagline: "Viking heritage first, then fjord scenery for a Nordfjordeid cruise day",
  defaultDescription:
    "Independent Nordfjordeid cruise-port planning: Viking heritage at Sagastad and the Myklebust Ship, Tvinnefossen, Mount Stranda viewpoints, Briksdal day trips from this pier, and published ship schedules.",
  defaultOgImage: siteImages.hero,
  defaultOgImageAlt: imageAlts.hero,
  copyrightEntity: "Nordfjordeid Shore Excursions",
  shoreExcursionsPath: "/excursions",
  plannerPath: "/one-day-in-nordfjordeid",
  schedulePath: "/ship-schedule",
  nationalAuthorityUrl: "https://norwayshoreexcursions.com",
  contactEmail: "hello@nordfjordeidshoreexcursions.com",
  contactEmailVerified: true,
} as const;
