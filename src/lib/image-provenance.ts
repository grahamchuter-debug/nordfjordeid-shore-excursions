/**
 * Image provenance registry for Nordfjordeid Shore Excursions.
 * NEW IMAGE SOURCING IS NOT AUTHORISED without verified rights.
 */

export type ImageProvenance = {
  key: string;
  urlOrPath: string;
  status:
    | "KEEP"
    | "REPLACE"
    | "WRONG_LOCATION"
    | "DUPLICATE"
    | "PROVENANCE_UNKNOWN"
    | "BROKEN";
  notes: string;
};

export const nordfjordeidImageProvenance: readonly ImageProvenance[] = [
  {
    key: "hero",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/f/f6/Sagastad_06.jpg",
    status: "KEEP",
    notes:
      "Wikimedia Commons. Myklebust Ship / Sagastad Viking Centre. Rights later-hardening.",
  },
  {
    key: "sagastadCentre",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/b/bd/Sagastad_02.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Sagastad Viking Centre. Rights later-hardening.",
  },
  {
    key: "nordfjordeidHarbour",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/a/af/Nordfjordeid%2C_Norway_%28Unsplash%29.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons / Unsplash-era Nordfjordeid harbour. Rights later-hardening.",
  },
  {
    key: "nordfjordeidVillage",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/2/25/Nordfjordeid_ovenfra.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Aerial Nordfjordeid. Rights later-hardening.",
  },
  {
    key: "briksdalGlacier",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/c/ca/Briksdalsbreen_Glacier_-Norway.jpg",
    status: "KEEP",
    notes:
      "Wikimedia Commons. Briksdal Glacier as day-trip destination FROM Nordfjordeid pier. Not Olden port identity.",
  },
  {
    key: "hornindalLake",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/6/6a/Hornindalsvatnet.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Hornindalsvatnet. Rights later-hardening.",
  },
  {
    key: "tvinnefossen",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/4/4f/2012-07_Tvinnefossen_01.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Tvinnefossen. Rights later-hardening.",
  },
  {
    key: "hovenLoenUnused",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/a/a8/Hoven_Loen.jpg",
    status: "WRONG_LOCATION",
    notes:
      "REMOVED FROM RENDER: Hoven_Loen.jpg previously used as Mount Stranda hero/card. Loen / Hoven geography — not Stranda, not Nordfjordeid local. Catalogued in provenance only. No genuine Loen product section exists to host this asset.",
  },
  {
    key: "geirangerViewpoint",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/1/10/Flydalsjuvet_Geiranger_Geirangerfjorden.jpg",
    status: "WRONG_LOCATION",
    notes:
      "FLAG: Flydalsjuvet Geiranger image previously used in Mount Stranda gallery. Remains removed from Nordfjordeid Stranda gallery. Not local Stranda product evidence. Sister-port card use only.",
  },
  {
    key: "oldedalen",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/f/ff/Oldedalen.jpg",
    status: "KEEP",
    notes:
      "Wikimedia Commons. Oldedalen on Briksdal day-trip route FROM Nordfjordeid. Acceptable as en-route scenery on Briksdal product only — removed from Tvinnefossen gallery.",
  },
  {
    key: "ljoeenViewpoint",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/3/3c/Ljoen_viewpoint2013-1.jpg",
    status: "KEEP",
    notes:
      "Wikimedia Commons. Ljøen viewpoint used as Mount Stranda hero/card and gallery (corridor-accurate replacement for Hoven_Loen).",
  },
  {
    key: "sisterPortCards",
    urlOrPath:
      "src/lib/site-images.ts flam/bergen/stavanger/alesund/geiranger/olden cards",
    status: "KEEP",
    notes:
      "Unused related-port assets in explore-norwegian-ports.tsx. Not labelled as Nordfjordeid local. Component is not on the homepage.",
  },
] as const;
