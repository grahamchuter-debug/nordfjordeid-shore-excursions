/** Verified Wikimedia Commons URLs (resolved via Commons API, HTTP 200 checked). */

const nordfjordeidHarbour =
  "https://upload.wikimedia.org/wikipedia/commons/a/af/Nordfjordeid%2C_Norway_%28Unsplash%29.jpg";
const nordfjordeidAerial =
  "https://upload.wikimedia.org/wikipedia/commons/2/25/Nordfjordeid_ovenfra.jpg";
const sagastadVikingShip =
  "https://upload.wikimedia.org/wikipedia/commons/f/f6/Sagastad_06.jpg";
const sagastadVikingCentre =
  "https://upload.wikimedia.org/wikipedia/commons/b/bd/Sagastad_02.jpg";
const briksdalGlacier =
  "https://upload.wikimedia.org/wikipedia/commons/c/ca/Briksdalsbreen_Glacier_-Norway.jpg";
const briksdalWaterfall =
  "https://upload.wikimedia.org/wikipedia/commons/c/c7/Briksdal_Glacier_Norway_%28213014897%29.jpeg";
const hornindalLake =
  "https://upload.wikimedia.org/wikipedia/commons/6/6a/Hornindalsvatnet.jpg";
const ljoeenViewpoint =
  "https://upload.wikimedia.org/wikipedia/commons/3/3c/Ljoen_viewpoint2013-1.jpg";
const geirangerViewpoint =
  "https://upload.wikimedia.org/wikipedia/commons/1/10/Flydalsjuvet_Geiranger_Geirangerfjorden.jpg";
const tvinnefossen =
  "https://upload.wikimedia.org/wikipedia/commons/4/4f/2012-07_Tvinnefossen_01.jpg";
const oldedalen =
  "https://upload.wikimedia.org/wikipedia/commons/f/ff/Oldedalen.jpg";

export const siteImages = {
  hero: sagastadVikingShip,
  nordfjordeidHarbour,
  nordfjordeidVillage: nordfjordeidAerial,
  sagastadViking: sagastadVikingShip,
  sagastadCentre: sagastadVikingCentre,
  briksdalGlacier,
  briksdalWaterfall,
  hornindalLake,
  // Mount Stranda visual slots use Ljøen corridor assets already in-repo.
  mountStranda: ljoeenViewpoint,
  ljoeenViewpoint,
  geirangerViewpoint,
  tvinnefossen,
  oldedalen,
  portGuide: nordfjordeidHarbour,
  worthVisiting: sagastadVikingShip,
  oneDay: hornindalLake,
  bestTime: briksdalGlacier,
  briksdalTour: briksdalGlacier,
  mountStrandaTour: ljoeenViewpoint,
  vikingHeritageTour: sagastadVikingShip,
  tvinnefossenTour: tvinnefossen,
  privateHighlightsTour: nordfjordeidHarbour,
  flamPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/5/56/Fl%C3%A5m_fr%C3%A5_cruiseskip_ved_kai.jpg",
  bergenPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/f/fe/Harbour_Bergen_Norway_2009_5.jpg",
  stavangerPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/3/3a/Stavanger_havn.jpg",
  alesundPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/c/c7/%C3%85lesund_Hafen_lub_2025-07-28_img04.jpg",
  geirangerPortCard: geirangerViewpoint,
  oldenPortCard: briksdalGlacier,
  eidfjordPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/b/b6/Voringsfossen_waterfall_at_Eidfjord%2C_Norway.jpg",
  moldePortCard:
    "https://upload.wikimedia.org/wikipedia/commons/b/b5/Molde_Hafen.jpg",
  honningsvagPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/a/af/Globe_Monument_at_Nordkapp.jpg",
  kristiansandPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/0/0a/Kristiansand_harbour_2015.jpg",
  hellesyltPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/c/c0/Hellesyltfossen_%282%29.jpg",
  trondheimPortCard:
    "https://upload.wikimedia.org/wikipedia/commons/e/e1/Houses_on_Nidelva_Riverfront%2C_Trondheim%2C_West_view_20150605_2.jpg",
} as const;

export const imageAlts = {
  hero: "Myklebust Ship replica at Sagastad Viking Centre, Nordfjordeid - what makes this port unique",
  nordfjordeidHarbour:
    "Nordfjordeid cruise port harbour with calm fjord waters and village waterfront",
  nordfjordeidVillage:
    "Aerial view of peaceful Nordfjordeid fjord village on Nordfjord near the cruise pier",
  sagastadViking:
    "Myklebust Ship replica at Sagastad Viking Centre, Nordfjordeid Viking heritage",
  sagastadCentre:
    "Sagastad Viking Centre building and exhibits at Nordfjordeid",
  briksdalGlacier:
    "Briksdalsbreen glacier terminus reached on shore excursions from Nordfjordeid",
  briksdalWaterfall:
    "Waterfall and glacial lake scenery at Briksdal Glacier on Nordfjordeid glacier tours",
  hornindalLake:
    "Hornindalsvatnet, Europe's deepest lake, on scenic drives from Nordfjordeid",
  mountStranda:
    "Ljøen viewpoint overlooking fjord and mountain valleys on the Mount Stranda scenic corridor from Nordfjordeid",
  ljoeenViewpoint:
    "Ljøen viewpoint overlooking fjord and mountain valleys on Mount Stranda tours",
  geirangerViewpoint:
    "Flydalsjuvet Geiranger viewpoint (not used in Nordfjordeid Mount Stranda gallery)",
  tvinnefossen:
    "Tvinnefossen waterfall in the Nordfjord countryside near Nordfjordeid",
  oldedalen:
    "Oldedalen valley scenery on the Briksdal Glacier day trip from Nordfjordeid",
  portGuide:
    "Nordfjordeid harbour and village waterfront, cruise port guide for shore passengers",
  worthVisiting:
    "Myklebust Ship replica at Sagastad, why Nordfjordeid is worth visiting on a cruise",
  oneDay:
    "Hornindalsvatnet deep blue lake on a one day in Nordfjordeid cruise itinerary",
  bestTime:
    "Briksdal Glacier in summer light, best time to visit Nordfjordeid on a cruise",
  briksdalTourCard:
    "Briksdal Glacier discovery tour with Nordfjord valley scenery from Nordfjordeid",
  mountStrandaTourCard:
    "Ljøen viewpoint on the Mount Stranda scenic corridor from Nordfjordeid",
  vikingHeritageTourCard:
    "Myklebust Ship at Sagastad Viking Centre - signature Nordfjordeid shore excursion",
  tvinnefossenTourCard:
    "Tvinnefossen waterfall and scenic countryside on a short Nordfjordeid tour",
  privateHighlightsTourCard:
    "Nordfjordeid harbour and village on a private highlights tour",
  flamPortCard:
    "Flam harbour with cruise ship at the pier, Flam Shore Excursions",
  bergenPortCard:
    "Bergen harbour and waterfront, Bergen Shore Excursions",
  stavangerPortCard:
    "Stavanger harbour with cruise-friendly waterfront, Stavanger Shore Excursions",
  alesundPortCard:
    "Alesund harbour with cruise-friendly waterfront, Alesund Shore Excursions",
  geirangerPortCard:
    "Geirangerfjord viewpoint with cruise ship, Geiranger Shore Excursions",
  oldenPortCard:
    "Briksdal Glacier and Nordfjord scenery, Olden Shore Excursions",
  eidfjordPortCard:
    "Vøringsfossen waterfall and Hardanger scenery, Eidfjord Shore Excursions",
  moldePortCard:
    "Molde harbour and Atlantic coast, Molde Shore Excursions",
  honningsvagPortCard:
    "North Cape Globe Monument, Honningsvag Shore Excursions",
  kristiansandPortCard:
    "Kristiansand harbour waterfront, Kristiansand Shore Excursions",
  hellesyltPortCard:
    "Hellesyltfossen waterfall in the village, Hellesylt Shore Excursions",
  trondheimPortCard:
    "Nidelva riverfront houses in Trondheim, Trondheim Shore Excursions",
} as const;
