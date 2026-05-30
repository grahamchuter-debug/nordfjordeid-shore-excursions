import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "Nordfjordeid Cruise Port Guide",
  description:
    "Nordfjordeid cruise port guide for passengers: pier access, walking distance to town, Sagastad Viking Centre, local transport, Briksdal Glacier and Mount Stranda timing, weather advice, and return-to-ship buffer guidance.",
  path: "/nordfjordeid-port-guide",
  ogImage: siteImages.portGuide,
  ogImageAlt: imageAlts.portGuide,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Nordfjordeid Port Guide" },
] as const;

const relatedLinks = [
  { label: "Shore excursions", href: "/excursions" },
  { label: "One day in Nordfjordeid", href: "/one-day-in-nordfjordeid" },
  {
    label: "Is Nordfjordeid worth visiting?",
    href: "/is-nordfjordeid-worth-visiting",
  },
  { label: "Best time to visit", href: "/best-time-to-visit-nordfjordeid" },
] as const;

const faqs = [
  {
    question: "Where do cruise ships dock in Nordfjordeid?",
    answer:
      "Most cruise ships dock at or near the Nordfjordeid harbour in the compact village centre on Nordfjord. Passengers typically step ashore within minutes of shops, Sagastad Viking Centre, and excursion meeting points.",
  },
  {
    question: "How far is Nordfjordeid town from the cruise pier?",
    answer:
      "The village is compact and walkable. Harbour paths, Sagastad, and local cafés are usually within a few minutes on foot from the cruise pier.",
  },
  {
    question: "How early should cruise passengers return to the ship in Nordfjordeid?",
    answer:
      "Plan to be back at the pier at least 30 to 45 minutes before all aboard. Countryside and glacier tours need the full buffer because of mountain-road travel times.",
  },
  {
    question: "Can I visit Briksdal Glacier on a short Nordfjordeid port call?",
    answer:
      "No. Briksdal Glacier Discovery requires approximately six and a half hours and suits port calls of six to eight hours or more. Shorter calls should focus on Viking heritage, harbour time, or Tvinnefossen waterfall tours.",
  },
] as const;

export default function NordfjordeidPortGuidePage() {
  return (
    <ContentPage
      title="Nordfjordeid Port Guide for Cruise Passengers"
      lead="Everything you need to navigate Nordfjordeid cruise port, walking distances to the peaceful village, Sagastad Viking Centre, local transport, Briksdal Glacier and Mount Stranda timing considerations, weather advice, and return-to-ship buffer guidance."
      heroImage={pageMeta.ogImage}
      heroImageAlt={pageMeta.ogImageAlt}
      pagePath={pageMeta.path}
      pageDescription={pageMeta.description}
      breadcrumbs={breadcrumbs}
      relatedLinks={relatedLinks}
      faqs={faqs}
    >
      <section>
        <h2>Nordfjordeid cruise port location</h2>
        <p>
          Nordfjordeid sits on the shores of Nordfjord in Vestland county as a
          peaceful fjord town with a compact harbour layout. Cruise passengers
          arrive directly into village-scale streets rather than an industrial
          terminal, making this one of Norway&apos;s calmer cruise ports.
        </p>
        <p>
          The town combines Viking heritage at Sagastad with easy access to
          longer scenic routes toward Briksdal Glacier, Hornindal Lake, and
          Mount Stranda viewpoints when your ship schedule allows.
        </p>
      </section>

      <section>
        <h2>Walking distance to town</h2>
        <p>
          Nordfjordeid&apos;s peaceful village layout puts most essentials within
          easy walking distance of the cruise pier.
        </p>
        <ul>
          <li>
            <strong>Harbour and waterfront:</strong> immediate access from most
            cruise landings
          </li>
          <li>
            <strong>Sagastad Viking Centre:</strong> short walk from the harbour
            area
          </li>
          <li>
            <strong>Village shops and cafés:</strong> compact centre, no taxi
            required for basic exploring
          </li>
          <li>
            <strong>Excursion meeting points:</strong> typically in the village
            centre near the pier
          </li>
        </ul>
      </section>

      <section>
        <h2>Sagastad Viking Centre and Myklebust Ship</h2>
        <p>
          Sagastad is Nordfjordeid&apos;s signature cultural attraction, centred
          on the story of the Myklebust Ship and Viking maritime heritage in
          Nordfjord. The full-scale ship replica and exhibits make this an ideal
          focus for shorter port calls and family-friendly sightseeing.
        </p>
        <p>
          The{" "}
          <Link href="/excursions/viking-heritage-village-walk">
            Viking Heritage and Village Walk
          </Link>{" "}
          excursion combines Sagastad with harbour and town paths for passengers
          who want guided context on a compact schedule.
        </p>
      </section>

      <section>
        <h2>Local transport</h2>
        <p>
          Most cruise passengers rely on pre-booked shore excursions for
          countryside, glacier, and viewpoint touring. Local buses exist in the
          wider Nordfjord region but do not replace the timing certainty of
          cruise-oriented coaches on mountain roads.
        </p>
        <ul>
          <li>
            <strong>Shore excursions:</strong> recommended for Briksdal Glacier,
            Mount Stranda, and Tvinnefossen routes
          </li>
          <li>
            <strong>Walking:</strong> best for village, harbour, and Sagastad on
            short calls
          </li>
          <li>
            <strong>Taxis:</strong> limited availability; book early on multi-ship
            days if needed
          </li>
        </ul>
      </section>

      <section>
        <h2>Briksdal Glacier timing considerations</h2>
        <p>
          The{" "}
          <Link href="/excursions/briksdal-glacier-discovery">
            Briksdal Glacier Discovery
          </Link>{" "}
          tour runs approximately six and a half hours including scenic driving
          through Nordfjord, Hornindal Lake country, and Oldedalen toward the
          glacier. Book only when your confirmed time ashore is six to eight hours
          or more.
        </p>
        <p>
          Mountain roads and glacier walking add variability. Allow the full
          45-minute return buffer recommended in our Cruise Smart Planner rather
          than cutting margins on a long glacier day.
        </p>
      </section>

      <section>
        <h2>Mount Stranda and longer scenic tour timing</h2>
        <p>
          The{" "}
          <Link href="/excursions/mount-stranda-panoramic-views">
            Mount Stranda and Panoramic Views
          </Link>{" "}
          tour typically runs four to five hours with scenic driving via
          Hornindalen, Hellesylt gateway roads, and Ljøen viewpoints. It fits best
          when you have four to six hours ashore with confirmed return margins.
        </p>
        <p>
          Weather affects visibility at elevated viewpoints. If conditions are
          poor, consider the{" "}
          <Link href="/excursions/tvinnefossen-waterfall">
            Tvinnefossen Waterfall
          </Link>{" "}
          or Viking heritage options instead.
        </p>
      </section>

      <section>
        <h2>Weather and clothing advice</h2>
        <p>
          Nordfjord weather changes quickly, especially on mountain roads and at
          glacier viewpoints. Layer waterproof and windproof clothing even on
          sunny mornings.
        </p>
        <ul>
          <li>Waterproof jacket and comfortable walking shoes</li>
          <li>Warm mid-layer for gondola and glacier stops</li>
          <li>Sunglasses and sunscreen for bright fjord reflections</li>
          <li>Compact umbrella or packable rain gear for village walks</li>
        </ul>
      </section>

      <section>
        <h2>Return-to-ship buffer advice</h2>
        <p>
          Use the{" "}
          <Link href="/#planner">Cruise Smart Planner</Link> on the homepage to
          calculate recommended and latest comfortable return times based on your
          ship&apos;s departure. As a rule:
        </p>
        <ul>
          <li>
            <strong>45 minutes before departure:</strong> recommended buffer for
            countryside and glacier tours
          </li>
          <li>
            <strong>30 minutes before departure:</strong> latest comfortable
            return for village-only days
          </li>
          <li>
            Confirm your cruise line&apos;s official all-aboard time on the ship
            app the night before
          </li>
        </ul>
      </section>
    </ContentPage>
  );
}
