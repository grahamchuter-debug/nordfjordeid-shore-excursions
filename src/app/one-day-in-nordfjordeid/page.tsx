import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "One Day in Nordfjordeid, Sample Cruise Itineraries",
  description:
    "Sample one-day Nordfjordeid cruise itineraries: relaxed village day, Viking heritage, Tvinnefossen waterfall, full-day Briksdal Glacier, and Mount Stranda scenic viewpoints matched to port hours.",
  path: "/one-day-in-nordfjordeid",
  ogImage: siteImages.oneDay,
  ogImageAlt: imageAlts.oneDay,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "One Day in Nordfjordeid" },
] as const;

const relatedLinks = [
  { label: "Nordfjordeid port guide", href: "/nordfjordeid-port-guide" },
  { label: "All excursions", href: "/excursions" },
  { label: "Cruise Smart Planner", href: "/#planner" },
] as const;

const faqs = [
  {
    question: "What can I do in Nordfjordeid with only three hours ashore?",
    answer:
      "Focus on the Viking Heritage and Village Walk, Sagastad Viking Centre, and harbour time. Avoid Briksdal Glacier and Mount Stranda routes on very short calls.",
  },
  {
    question: "What is the best full-day itinerary in Nordfjordeid?",
    answer:
      "When you have six to eight hours or more, the Briksdal Glacier Discovery tour is the headline full-day choice, optionally followed by relaxed village time if your schedule allows.",
  },
  {
    question: "Can I combine multiple Nordfjordeid tours in one day?",
    answer:
      "Only on long port calls. Most excursions are designed as half-day or full-day blocks. Use the Cruise Smart Planner to confirm realistic combinations before booking.",
  },
] as const;

export default function OneDayInNordfjordeidPage() {
  return (
    <ContentPage
      title="One Day in Nordfjordeid"
      lead="Sample cruise-day itineraries for Nordfjordeid matched to typical port windows, from a short relaxed village day to full-day Briksdal Glacier and Mount Stranda scenic touring."
      heroImage={pageMeta.ogImage}
      heroImageAlt={pageMeta.ogImageAlt}
      pagePath={pageMeta.path}
      pageDescription={pageMeta.description}
      breadcrumbs={breadcrumbs}
      relatedLinks={relatedLinks}
      faqs={faqs}
    >
      <section>
        <h2>Match your itinerary to your hours ashore</h2>
        <p>
          Nordfjordeid rewards calm pacing. These sample days assume you confirm
          your ship&apos;s all-aboard time and use the{" "}
          <Link href="/#planner">Cruise Smart Planner</Link> before booking
          excursions.
        </p>
      </section>

      <section>
        <h2>Short relaxed village day (under 3 hours)</h2>
        <p>
          Best for very short port calls when you want peaceful fjord-town
          atmosphere without countryside transfers.
        </p>
        <ul>
          <li>Disembark and walk the harbour waterfront</li>
          <li>Visit Sagastad Viking Centre if time allows</li>
          <li>Coffee at a village café with fjord views</li>
          <li>Return to pier 30 to 45 minutes before all aboard</li>
        </ul>
        <p>
          Recommended tour:{" "}
          <Link href="/excursions/viking-heritage-village-walk">
            Viking Heritage and Village Walk
          </Link>
        </p>
      </section>

      <section>
        <h2>Viking heritage day (3 to 4 hours)</h2>
        <p>
          A cultural focus on Nordfjordeid&apos;s historic character and
          family-friendly sightseeing near the pier.
        </p>
        <ul>
          <li>Morning: guided Viking heritage and village walk</li>
          <li>Extended time at Sagastad and Myklebust Ship exhibits</li>
          <li>Independent harbour stroll and photo stops</li>
          <li>Calm return with full buffer before departure</li>
        </ul>
        <p>
          Alternative: combine with{" "}
          <Link href="/excursions/private-nordfjordeid-highlights">
            Private Nordfjordeid Highlights
          </Link>{" "}
          for flexible pacing.
        </p>
      </section>

      <section>
        <h2>Waterfall and countryside day (3 to 4 hours)</h2>
        <p>
          Gentle nature and photo opportunities without committing to a full
          glacier excursion.
        </p>
        <ul>
          <li>Morning: Tvinnefossen Waterfall and scenic countryside tour</li>
          <li>Photo stops at waterfall and valley viewpoints</li>
          <li>Brief village time on return if schedule allows</li>
        </ul>
        <p>
          Recommended tour:{" "}
          <Link href="/excursions/tvinnefossen-waterfall">
            Tvinnefossen Waterfall and Scenic Countryside
          </Link>
        </p>
      </section>

      <section>
        <h2>Full-day Briksdal Glacier day (6 to 8 hours)</h2>
        <p>
          The headline nature itinerary for passengers with a strong port window
          who want glacier and Nordfjord scenery.
        </p>
        <ul>
          <li>Early departure for Briksdal Glacier Discovery tour</li>
          <li>Scenic drive via Hornindal Lake and Nordfjord valleys</li>
          <li>Glacier lake viewpoints and waterfall stops</li>
          <li>Return directly to pier with 45-minute buffer</li>
        </ul>
        <p>
          Recommended tour:{" "}
          <Link href="/excursions/briksdal-glacier-discovery">
            Briksdal Glacier Discovery
          </Link>
        </p>
      </section>

      <section>
        <h2>Scenic Mount Stranda and viewpoints day (4 to 6 hours)</h2>
        <p>
          Dramatic fjord and mountain panoramas when your ship timing clearly
          allows a longer scenic drive.
        </p>
        <ul>
          <li>Morning: Mount Stranda and Panoramic Views tour</li>
          <li>Hornindal Lake and Ljøen viewpoint photo stops</li>
          <li>Coffee and waffles where available on route</li>
          <li>Return to Nordfjordeid pier by recommended return time</li>
        </ul>
        <p>
          Recommended tour:{" "}
          <Link href="/excursions/mount-stranda-panoramic-views">
            Mount Stranda and Panoramic Views
          </Link>
        </p>
      </section>

      <section>
        <h2>Eight-plus-hour combination day</h2>
        <p>
          On the longest port calls, passengers often choose Briksdal Glacier in
          the morning and relaxed Sagastad or private highlights time in the
          afternoon, or a full private highlights day tailored to the group.
        </p>
        <p>
          See the{" "}
          <Link href="/excursions/private-nordfjordeid-highlights">
            Private Nordfjordeid Highlights Tour
          </Link>{" "}
          for flexible full-day options.
        </p>
      </section>
    </ContentPage>
  );
}
