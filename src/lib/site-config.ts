import { imageAlts, siteImages } from "@/lib/site-images";

export const siteConfig = {
  name: "Nordfjordeid Shore Excursions",
  url: "https://nordfjordeidshoreexcursions.com",
  locale: "en_GB",
  defaultDescription:
    "Independent Nordfjordeid cruise port guides and shore excursion planning — Viking heritage at Sagastad and the Myklebust Ship, plus Briksdal Glacier, Hornindal Lake, Mount Stranda viewpoints, and peaceful fjord village scenery.",
  defaultOgImage: siteImages.hero,
  defaultOgImageAlt: imageAlts.hero,
  copyrightEntity: "Nordfjordeid Shore Excursions",
  shoreExcursionsPath: "/excursions",
} as const;
