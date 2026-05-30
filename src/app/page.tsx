import type { Metadata } from "next";
import Link from "next/link";

import { CruisePortDayPlanner } from "@/components/cruise-port-day-planner";
import {
  ExploreNorwegianPorts,
  explorePortsFromNordfjordeid,
} from "@/components/explore-norwegian-ports";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { PlannerInterestGroups } from "@/components/planner-interest-groups";
import { TourCard } from "@/components/tour-card";
import {
  featuredVikingTour,
  nordfjordeidTourCards,
  nordfjordeidTourListItems,
} from "@/lib/nordfjordeid-tours";
import { buildPageMetadata } from "@/lib/site-metadata";
import {
  buildFaqSchema,
  buildItemListSchema,
  buildWebPageSchema,
} from "@/lib/site-schema";
import { imageAlts, siteImages } from "@/lib/site-images";
import { siteConfig } from "@/lib/site-config";

const pageMeta = {
  title:
    "Nordfjordeid Shore Excursions | Fjord Tours & Cruise Port Guides for Passengers",
  description:
    "Plan your Nordfjordeid cruise port day with Briksdal Glacier tours, Mount Stranda viewpoints, Viking heritage at Sagastad, port guides, and return-to-ship friendly shore excursion advice.",
  path: "/",
} as const;

export const metadata: Metadata = buildPageMetadata({
  ...pageMeta,
  ogImage: siteImages.hero,
  ogImageAlt: imageAlts.hero,
  absoluteTitle: true,
});

const trustBadges = [
  { label: "Sagastad Viking Centre", accent: true },
  { label: "Return to ship on time", accent: false },
  { label: "Fjord village scenery", accent: false },
  { label: "Cruise passenger friendly", accent: false },
] as const;

const homeFaqs = [
  {
    question: "Is Nordfjordeid worth visiting from a cruise ship?",
    answer:
      "Yes. Nordfjordeid offers a calmer fjord-village atmosphere with Viking heritage at Sagastad, access to Briksdal Glacier and Hornindal Lake on longer calls, and peaceful harbour scenery ideal for cruise passengers who prefer a quieter Norway port.",
  },
  {
    question: "How long should I spend in Nordfjordeid?",
    answer:
      "Under three hours suits Viking heritage and harbour time. Three to four hours allows Tvinnefossen or private highlights. Six to eight hours unlocks Briksdal Glacier or Mount Stranda. Eight or more hours enables full glacier days with relaxed village time.",
  },
  {
    question: "Can I visit Briksdal Glacier from Nordfjordeid cruise port?",
    answer:
      "Yes, on port calls of six or more hours. Briksdal Glacier Discovery is the headline full-day tour with scenic Nordfjord driving, Hornindal Lake scenery, and glacier lake viewpoints.",
  },
  {
    question: "What is the best Nordfjordeid shore excursion?",
    answer:
      "For most short and medium port calls, the Viking Heritage and Village Walk at Sagastad is the signature choice — it is what makes Nordfjordeid distinct from glacier-only ports. With six or more hours ashore, add Briksdal Glacier Discovery.",
  },
  {
    question: "Is Nordfjordeid walkable from the cruise port?",
    answer:
      "Yes. Nordfjordeid is a compact fjord village and most ships dock near the harbour. Sagastad Viking Centre, shops, and excursion meeting points are within easy walking distance.",
  },
] as const;

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: pageMeta.path,
            title: pageMeta.title,
            description: pageMeta.description,
          }),
          buildItemListSchema(nordfjordeidTourListItems),
          buildFaqSchema(homeFaqs),
        ]}
      />
      <main className="min-h-screen bg-white text-slate-900">
        <PageHero
          image={siteImages.hero}
          imageAlt={imageAlts.hero}
          centered
          compact
          overlay="viking"
          className="min-h-[25rem] md:min-h-[31rem] lg:min-h-[34rem]"
        >
          <p className="mb-3 inline-flex rounded-full border border-[var(--norway-red)]/40 bg-[var(--norway-red)]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white sm:mb-4 sm:text-xs">
            Home of the Myklebust Ship
          </p>
          <h1 className="mb-3 text-2xl font-bold text-white sm:mb-5 sm:text-4xl md:text-5xl lg:text-6xl">
            Nordfjordeid Shore Excursions
          </h1>

          <p className="mx-auto mb-5 max-w-3xl text-sm text-white/95 sm:mb-7 sm:text-lg md:text-xl">
            Viking heritage at Sagastad, peaceful fjord-village scenery, and
            cruise-friendly tours to Briksdal Glacier, Hornindal Lake, and Mount
            Stranda — more than another glacier gateway port.
          </p>

          <a
            href="#tours"
            className="btn-primary px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base"
          >
            View Excursions
          </a>

          <ul className="mx-auto mt-4 flex max-w-2xl flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-3">
            {trustBadges.map((badge) => (
              <li
                key={badge.label}
                className={`rounded-full px-3 py-1.5 text-xs font-medium text-white/95 backdrop-blur-sm sm:px-4 sm:text-sm ${
                  badge.accent
                    ? "badge-accent-red"
                    : "border border-white/25 bg-white/10"
                }`}
              >
                {badge.label}
              </li>
            ))}
          </ul>
        </PageHero>

        <section id="tours" className="border-t bg-surface-muted">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="mb-2 text-3xl font-bold sm:mb-3 sm:text-4xl">
              Popular Nordfjordeid Tours
            </h2>
            <p className="mb-4 max-w-2xl text-slate-600">
              Start with Viking heritage at Sagastad — the shore experience that
              sets Nordfjordeid apart — then explore glacier, viewpoint, and
              countryside tours when your ship schedule allows.
            </p>

            <div className="mb-8">
              <TourCard
                href={featuredVikingTour.href}
                image={featuredVikingTour.image}
                imageAlt={featuredVikingTour.imageAlt}
                title={featuredVikingTour.title}
                description={featuredVikingTour.description}
                badge={featuredVikingTour.badge}
                highlight="viking"
                className="md:[&_.relative]:h-64 lg:[&_.relative]:h-72"
              />
            </div>

            <h3 className="mb-4 text-lg font-semibold text-slate-800">
              Glacier, viewpoints &amp; countryside
            </h3>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
              {nordfjordeidTourCards.map((tour) => (
                <TourCard
                  key={tour.href}
                  href={tour.href}
                  image={tour.image}
                  imageAlt={tour.imageAlt}
                  title={tour.title}
                  description={tour.description}
                  badge={tour.badge}
                />
              ))}
            </div>
            <p className="mt-8">
              <Link
                href="/excursions"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-[var(--norway-blue)] hover:text-[var(--norway-blue)]"
              >
                View all Nordfjordeid excursions
              </Link>
            </p>
          </div>
        </section>

        <section id="why-nordfjordeid" className="border-t bg-white">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
              Why Nordfjordeid Is Ideal for Cruise Shore Excursions
            </h2>
            <p className="text-base leading-8 text-slate-700 sm:text-lg">
              Nordfjordeid sits on Nordfjord as a peaceful fjord town with Viking
              heritage at Sagastad, compact village streets, and access to
              Briksdal Glacier, Hornindal Lake, and Mount Stranda viewpoints on
              shore excursions timed for return-to-ship schedules.
            </p>
            <ul className="mt-6 list-disc space-y-2 pl-5 text-base leading-8 text-slate-700">
              <li>
                <strong>Sagastad Viking Centre</strong> and the Myklebust Ship —
                the signature reason to choose Nordfjordeid over glacier-only
                ports
              </li>
              <li>
                Briksdal Glacier and Hornindal Lake on full-day nature tours
              </li>
              <li>
                Mount Stranda and fjord panoramas on scenic drive excursions
              </li>
              <li>
                Compact village with easy shore access from the cruise pier
              </li>
              <li>
                Calmer atmosphere than busier glacier gateway ports
              </li>
              <li>
                Match excursions to your actual hours ashore with our Cruise
                Smart Planner
              </li>
            </ul>
          </div>
        </section>

        <section id="planner" className="border-t bg-white">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <CruisePortDayPlanner />
            <PlannerInterestGroups />
          </div>
        </section>

        <ExploreNorwegianPorts
          config={explorePortsFromNordfjordeid}
          variant="compact"
        />

        <section id="faqs" className="border-t bg-surface-muted">
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <h2 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
              Nordfjordeid cruise passenger FAQs
            </h2>
            <dl className="space-y-6">
              {homeFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-lg border border-slate-200 border-l-[3px] border-l-[var(--norway-blue)] bg-white p-5 shadow-sm"
                >
                  <dt className="font-semibold text-slate-900">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 leading-7 text-slate-700">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t bg-navy text-white">
          <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 sm:py-16">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Plan your Nordfjordeid port day with confidence
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
              Browse shore excursions, read the port guide, and use the Cruise
              Smart Planner, everything built for cruise passengers who need to
              return on time.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={siteConfig.shoreExcursionsPath}
                className="btn-primary sm:text-base"
              >
                Book a Tour
              </Link>
              <Link
                href="/nordfjordeid-port-guide"
                className="btn-secondary sm:text-base"
              >
                Nordfjordeid Port Guide
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
