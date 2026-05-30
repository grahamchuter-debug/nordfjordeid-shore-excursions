import { imageAlts, siteImages } from "@/lib/site-images";

export type NordfjordeidTourCard = {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  badge: string;
  highlight?: "viking" | "default";
};

export const featuredVikingTour: NordfjordeidTourCard = {
  href: "/excursions/viking-heritage-village-walk",
  image: siteImages.vikingHeritageTour,
  imageAlt: imageAlts.vikingHeritageTourCard,
  title: "Nordfjordeid Viking Heritage and Village Walk",
  description:
    "The experience you cannot get at Olden or Geiranger — Sagastad Viking Centre, the Myklebust Ship replica, harbour walks, and peaceful fjord-village culture minutes from the pier. Ideal for shorter cruise calls.",
  badge: "Only at Nordfjordeid",
  highlight: "viking",
};

export const nordfjordeidTourCards: readonly NordfjordeidTourCard[] = [
  {
    href: "/excursions/briksdal-glacier-discovery",
    image: siteImages.briksdalTour,
    imageAlt: imageAlts.briksdalTourCard,
    title: "Briksdal Glacier Discovery from Nordfjordeid",
    description:
      "Full-day nature tour to Briksdal Glacier with scenic Nordfjord drive, Hornindal Lake, Olden and Loen scenery, glacier lake viewpoints, and waterfalls.",
    badge: "Full-Day Glacier",
  },
  {
    href: "/excursions/mount-stranda-panoramic-views",
    image: siteImages.mountStrandaTour,
    imageAlt: imageAlts.mountStrandaTourCard,
    title: "Mount Stranda and Panoramic Views from Nordfjordeid",
    description:
      "Scenic drive tour with Hornindal Lake, Hellesylt, Ljøen viewpoint, Geirangerfjord views, and gondola-style mountain panoramas.",
    badge: "Best Viewpoint",
  },
  {
    href: "/excursions/tvinnefossen-waterfall",
    image: siteImages.tvinnefossenTour,
    imageAlt: imageAlts.tvinnefossenTourCard,
    title: "Tvinnefossen Waterfall and Scenic Countryside",
    description:
      "Short scenic waterfall tour with countryside photo stops and gentle nature, ideal for passengers who want scenery without a long full-day trip.",
    badge: "Scenic Countryside",
  },
  {
    href: "/excursions/private-nordfjordeid-highlights",
    image: siteImages.privateHighlightsTour,
    imageAlt: imageAlts.privateHighlightsTourCard,
    title: "Private Nordfjordeid Highlights Tour",
    description:
      "Flexible private sightseeing with village time, Viking heritage, viewpoints, and nearby waterfalls, best for families, couples, and small groups.",
    badge: "Private Option",
  },
] as const;

export const allNordfjordeidTourCards: readonly NordfjordeidTourCard[] = [
  featuredVikingTour,
  ...nordfjordeidTourCards,
];

export const nordfjordeidTourListItems = allNordfjordeidTourCards.map((tour) => ({
  name: tour.title,
  description: tour.description,
}));
