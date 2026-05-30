import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "Is Nordfjordeid Worth Visiting on a Cruise?",
  description:
    "Is Nordfjordeid worth visiting from a cruise ship? Quiet fjord town atmosphere, Viking heritage at Sagastad, Briksdal Glacier access, Hornindal Lake, and why Nordfjordeid suits passengers who want a calmer Norway port.",
  path: "/is-nordfjordeid-worth-visiting",
  ogImage: siteImages.worthVisiting,
  ogImageAlt: imageAlts.worthVisiting,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Is Nordfjordeid Worth Visiting?" },
] as const;

const relatedLinks = [
  { label: "Nordfjordeid port guide", href: "/nordfjordeid-port-guide" },
  { label: "One day in Nordfjordeid", href: "/one-day-in-nordfjordeid" },
  { label: "Best time to visit", href: "/best-time-to-visit-nordfjordeid" },
  { label: "Shore excursions", href: "/excursions" },
] as const;

const faqs = [
  {
    question: "Is Nordfjordeid worth visiting compared to Olden or Geiranger?",
    answer:
      "Nordfjordeid suits passengers who prefer a calmer fjord-village atmosphere with Viking heritage rather than the busiest glacier gateway crowds. Olden and Geiranger offer more iconic headline scenery but heavier tour traffic.",
  },
  {
    question: "What makes Nordfjordeid special for cruise passengers?",
    answer:
      "Sagastad Viking Centre, the Myklebust Ship story, compact walkable harbour, access to Briksdal Glacier and Hornindal Lake on longer calls, and a peaceful family-friendly pace ashore.",
  },
  {
    question: "Should I stay on the ship in Nordfjordeid?",
    answer:
      "Only if you have a very short technical call with no margin for even a village walk. Most passengers find meaningful sightseeing within minutes of the pier, and longer calls unlock outstanding glacier and viewpoint touring.",
  },
  {
    question: "Is Nordfjordeid good for families?",
    answer:
      "Yes. Viking heritage at Sagastad, easy village walks, and gentle waterfall tours make Nordfjordeid one of the more family-friendly Norwegian cruise ports.",
  },
] as const;

export default function IsNordfjordeidWorthVisitingPage() {
  return (
    <ContentPage
      title="Is Nordfjordeid Worth Visiting?"
      lead="An honest guide for cruise passengers weighing Nordfjordeid against busier Norway ports, covering quiet fjord-town atmosphere, Viking heritage, glacier access, and who will love this calmer Nordfjord call."
      heroImage={pageMeta.ogImage}
      heroImageAlt={pageMeta.ogImageAlt}
      pagePath={pageMeta.path}
      pageDescription={pageMeta.description}
      breadcrumbs={breadcrumbs}
      relatedLinks={relatedLinks}
      faqs={faqs}
    >
      <section>
        <h2>Yes, for passengers who want a calmer Norway port</h2>
        <p>
          Nordfjordeid is worth visiting when you value peaceful fjord-village
          scenery, Viking heritage, and a less hurried pace than glacier gateway
          ports like Olden or Geiranger. You still reach Briksdal Glacier,
          Hornindal Lake, and Mount Stranda viewpoints on longer calls, but the
          town itself feels historic, scenic, and family-friendly.
        </p>
      </section>

      <section>
        <h2>Quiet fjord town atmosphere</h2>
        <p>
          Unlike larger industrial cruise terminals, Nordfjordeid delivers an
          immediate sense of place: harbour paths, low-rise village streets, and
          Nordfjord water at your feet. Short calls still feel worthwhile because
          the pier connects directly to town rather than a remote shuttle zone.
        </p>
      </section>

      <section>
        <h2>Viking heritage and Sagastad</h2>
        <p>
          Sagastad Viking Centre anchors Nordfjordeid&apos;s cultural appeal with
          the Myklebust Ship theme and engaging exhibits. For history-minded
          passengers, this alone can justify going ashore on a half-day call.
        </p>
        <p>
          The{" "}
          <Link href="/excursions/viking-heritage-village-walk">
            Viking Heritage and Village Walk
          </Link>{" "}
          is designed specifically for this experience.
        </p>
      </section>

      <section>
        <h2>Briksdal Glacier access</h2>
        <p>
          On six-to-eight-hour port calls, Nordfjordeid is a practical base for
          the{" "}
          <Link href="/excursions/briksdal-glacier-discovery">
            Briksdal Glacier Discovery
          </Link>{" "}
          tour through Nordfjord, Hornindal Lake country, and Oldedalen valley
          scenery. Nature lovers on long calls get a headline glacier day without
          needing a separate Olden stop on the same itinerary.
        </p>
      </section>

      <section>
        <h2>Hornindal Lake and surrounding valleys</h2>
        <p>
          Hornindalsvatnet, one of Europe&apos;s deepest lakes, appears on scenic
          drives toward Briksdal Glacier and Mount Stranda touring. The deep blue
          water and steep valley walls add dramatic context to both full-day and
          half-day excursions from Nordfjordeid.
        </p>
      </section>

      <section>
        <h2>Who should choose Nordfjordeid excursions</h2>
        <ul>
          <li>
            <strong>First-time Norway visitors on long calls:</strong> Briksdal
            Glacier Discovery
          </li>
          <li>
            <strong>History and culture fans:</strong> Viking heritage and Sagastad
          </li>
          <li>
            <strong>Photographers:</strong> Mount Stranda panoramas and
            Tvinnefossen waterfall
          </li>
          <li>
            <strong>Families and couples:</strong> private highlights with flexible
            pacing
          </li>
          <li>
            <strong>Short-call passengers:</strong> village walk and harbour time
          </li>
        </ul>
      </section>

      <section>
        <h2>When Nordfjordeid may not be your priority</h2>
        <p>
          If your ship stops briefly with under three hours ashore and you have
          already seen Viking heritage elsewhere, you may prefer independent
          harbour time only. Passengers seeking only Geirangerfjord ship sailing
          views should confirm whether their itinerary includes Geiranger as a
          separate port day.
        </p>
        <p>
          Use the{" "}
          <Link href="/#planner">Cruise Smart Planner</Link> to match realistic
          tours to your actual timetable before deciding to stay aboard.
        </p>
      </section>
    </ContentPage>
  );
}
