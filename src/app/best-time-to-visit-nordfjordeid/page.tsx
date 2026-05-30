import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "Best Time to Visit Nordfjordeid on a Cruise",
  description:
    "Best time to visit Nordfjordeid on a cruise: seasonal weather, glacier and viewpoint visibility, Viking heritage sightseeing, cruise passenger crowds, and month-by-month planning advice.",
  path: "/best-time-to-visit-nordfjordeid",
  ogImage: siteImages.bestTime,
  ogImageAlt: imageAlts.bestTime,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Best Time to Visit Nordfjordeid" },
] as const;

const relatedLinks = [
  { label: "Nordfjordeid port guide", href: "/nordfjordeid-port-guide" },
  {
    label: "Is Nordfjordeid worth visiting?",
    href: "/is-nordfjordeid-worth-visiting",
  },
  { label: "One day in Nordfjordeid", href: "/one-day-in-nordfjordeid" },
] as const;

const faqs = [
  {
    question: "What is the best month to visit Nordfjordeid on a cruise?",
    answer:
      "June through August offers the longest daylight, warmest temperatures, and most reliable glacier and viewpoint touring. May and September can be excellent with fewer crowds but more variable weather.",
  },
  {
    question: "Can I visit Briksdal Glacier from Nordfjordeid in winter?",
    answer:
      "Most cruise calls occur between late spring and early autumn when glacier routes are fully operational. Winter cruise itineraries are less common in Nordfjord.",
  },
  {
    question: "Does weather affect Mount Stranda tours from Nordfjordeid?",
    answer:
      "Yes. Cloud and rain can limit visibility at Ljøen and gondola viewpoints. On poor-weather days, Viking heritage walks and Tvinnefossen waterfall tours remain good alternatives.",
  },
] as const;

export default function BestTimeToVisitNordfjordeidPage() {
  return (
    <ContentPage
      title="Best Time to Visit Nordfjordeid"
      lead="Seasonal guidance for cruise passengers planning a Nordfjordeid port day, from summer glacier touring and viewpoint clarity to shoulder-season calm and weather-aware excursion choices."
      heroImage={pageMeta.ogImage}
      heroImageAlt={pageMeta.ogImageAlt}
      pagePath={pageMeta.path}
      pageDescription={pageMeta.description}
      breadcrumbs={breadcrumbs}
      relatedLinks={relatedLinks}
      faqs={faqs}
    >
      <section>
        <h2>Peak cruise season (June to August)</h2>
        <p>
          Summer is the best time for full-day{" "}
          <Link href="/excursions/briksdal-glacier-discovery">
            Briksdal Glacier Discovery
          </Link>{" "}
          tours and{" "}
          <Link href="/excursions/mount-stranda-panoramic-views">
            Mount Stranda panoramic
          </Link>{" "}
          excursions. Long daylight hours, open mountain roads, and active glacier
          viewpoints make six-to-eight-hour port calls especially rewarding.
        </p>
        <p>
          Expect higher tour demand on peak summer weeks when multiple ships call
          at Nordfjord ports. Book excursions early and disembark promptly.
        </p>
      </section>

      <section>
        <h2>Shoulder season (May and September)</h2>
        <p>
          May and September offer a calmer Nordfjordeid experience with fewer
          crowds and attractive light for photography. Temperatures are cooler and
          rain is more frequent, so pack waterproof layers for all excursions.
        </p>
        <p>
          Viking heritage walks and Sagastad visits remain excellent in shoulder
          season. Confirm glacier route availability with operators if you sail
          early or late in the season.
        </p>
      </section>

      <section>
        <h2>Viking heritage and village sightseeing year-round</h2>
        <p>
          Sagastad Viking Centre and the compact village harbour suit almost any
          cruise call when ships visit Nordfjordeid. The{" "}
          <Link href="/excursions/viking-heritage-village-walk">
            Viking Heritage and Village Walk
          </Link>{" "}
          is the most weather-resilient excursion choice on cloudy or rainy days.
        </p>
      </section>

      <section>
        <h2>Waterfall and countryside touring</h2>
        <p>
          The{" "}
          <Link href="/excursions/tvinnefossen-waterfall">
            Tvinnefossen Waterfall
          </Link>{" "}
          tour can be striking in wet weather when water flow is strongest.
          Spring snowmelt and autumn rain often produce the most dramatic cascade
          photography.
        </p>
      </section>

      <section>
        <h2>Month-by-month overview</h2>
        <ul>
          <li>
            <strong>May:</strong> emerging season, fewer crowds, variable mountain
            visibility
          </li>
          <li>
            <strong>June to August:</strong> peak glacier and viewpoint touring,
            longest port-day potential
          </li>
          <li>
            <strong>September:</strong> calmer village atmosphere, good heritage
            sightseeing, cooler evenings
          </li>
        </ul>
      </section>

      <section>
        <h2>Plan around your ship schedule, not just the calendar</h2>
        <p>
          The best time to visit Nordfjordeid is when your itinerary gives enough
          hours ashore for your chosen excursion. Use the{" "}
          <Link href="/#planner">Cruise Smart Planner</Link> to translate your
          arrival and departure times into realistic tour recommendations for any
          month you sail.
        </p>
      </section>
    </ContentPage>
  );
}
