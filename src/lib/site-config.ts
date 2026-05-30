import { imageAlts, siteImages } from "@/lib/site-images";

export const siteConfig = {
  name: "Nordfjordeid Shore Excursions",
  url: "https://nordfjordeidshoreexcursions.com",
  locale: "en_GB",
  defaultDescription:
    "Independent Nordfjordeid cruise port guides and shore excursion planning for passengers visiting Briksdal Glacier, Hornindal Lake, Mount Stranda viewpoints, Viking heritage at Sagastad, and peaceful fjord village scenery.",
  defaultOgImage: siteImages.hero,
  defaultOgImageAlt: imageAlts.hero,
  copyrightEntity: "Nordfjordeid Shore Excursions",
  shoreExcursionsPath: "/excursions",
} as const;
