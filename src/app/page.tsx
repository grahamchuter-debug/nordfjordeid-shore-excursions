import type { Metadata } from "next";
import Link from "next/link";

import { CruisePortDayPlanner } from "@/components/cruise-port-day-planner";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { TourCard } from "@/components/tour-card";
import {
  formatScheduleDate,
  nordfjordeidScheduleIntegrity,
} from "@/lib/nordfjordeid-schedules";
import {
  allNordfjordeidTourCards,
  nordfjordeidTourListItems,
} from "@/lib/nordfjordeid-tours";
import { siteConfig } from "@/lib/site-config";
import { imageAlts, siteImages } from "@/lib/site-images";
import { buildPageMetadata } from "@/lib/site-metadata";
import {
  buildFaqSchema,
  buildItemListSchema,
  buildWebPageSchema,
} from "@/lib/site-schema";

const pageMeta = {
  title:
    "Nordfjordeid Shore Excursions | Sagastad Viking Heritage & Myklebust Ship Guides",
  description:
    "Plan your Nordfjordeid cruise port day with Sagastad Viking heritage and the Myklebust Ship first, then Tvinnefossen, Mount Stranda viewpoints, Briksdal day trips from this pier, and return-to-ship friendly advice.",
  path: "/",
} as const;

export const metadata: Metadata = buildPageMetadata({
  ...pageMeta,
  ogImage: siteImages.hero,
  ogImageAlt: imageAlts.hero,
  absoluteTitle: true,
});

const homeFaqs = [
  {
    question: "Is this site for cruise passengers calling at Nordfjordeid?",
    answer:
      "Yes. This is an independent Nordfjordeid cruise-port planning site. It helps you choose between Viking heritage at Sagastad, a short countryside outing, a longer viewpoint or glacier day trip from this pier, check published ship calls, and leave a return buffer. Confirm final timings with your cruise line.",
  },
  {
    question:
      "Should I start with Viking heritage, a waterfall outing, or a longer day trip?",
    answer:
      "Start with Sagastad and the Myklebust Ship on a short call. That is what makes Nordfjordeid distinct. Tvinnefossen and private highlights suit a medium call. Briksdal Glacier and Mount Stranda are longer day trips from this pier when hours ashore are confirmed.",
  },
  {
    question: "Can I do Sagastad and Briksdal because my ship stays all day?",
    answer:
      "Published hours ashore are not enough. Combining village heritage with a full glacier day trip needs confirmed tickets and a generous buffer. This site does not invent current centre hours or coach operation.",
  },
  {
    question: "Can I book shore excursions on this site?",
    answer:
      "This site is for planning and discovery. There is no live booking checkout here. Use the excursion pages and guides to understand options, then arrange tours through operators or your usual booking channel.",
  },
] as const;

export default function Home() {
  const firstLabel = nordfjordeidScheduleIntegrity.firstDate
    ? formatScheduleDate(nordfjordeidScheduleIntegrity.firstDate)
    : "";
  const lastLabel = nordfjordeidScheduleIntegrity.lastDate
    ? formatScheduleDate(nordfjordeidScheduleIntegrity.lastDate)
    : "";
  const featured = allNordfjordeidTourCards.slice(0, 3);
  const remaining = allNordfjordeidTourCards.slice(3);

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
      <main>
        <PageHero
          image={siteImages.hero}
          imageAlt={imageAlts.hero}
          overlay="viking"
          className="min-h-[28rem] md:min-h-[32rem]"
        >
          <p className="hero-eyebrow mb-3 text-xs font-semibold uppercase tracking-[0.2em]">
            {siteConfig.name}
          </p>
          <h1 className="font-display mb-5 max-w-4xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Your ship is in Nordfjordeid. Viking heritage first, then fjord
            scenery?
          </h1>
          <p className="max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
            Sagastad and the Myklebust Ship define this pier. Choose one main
            direction, then keep time to get back to the ship.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/excursions"
              className="btn-primary w-full justify-center sm:w-auto"
            >
              Explore Nordfjordeid excursions
            </Link>
            <Link
              href="/ship-schedule"
              className="btn-secondary w-full justify-center sm:w-auto"
            >
              Check your ship schedule
            </Link>
          </div>
        </PageHero>

        <section className="border-b border-[var(--border-light)] bg-[var(--surface)] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Three Nordfjordeid days</p>
            <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Viking heritage, short countryside, or a longer day trip
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              The inventory on this site already splits that way, with a private
              option when you want more pace control. Use the one-day guide for
              hours, not as proof that Sagastad and Briksdal will combine.
            </p>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  Viking heritage focus
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Sagastad, the Myklebust Ship and harbour walks when culture near
                  the pier is your priority. Confirm centre hours with the
                  operator.
                </p>
                <Link
                  href="/excursions/viking-heritage-village-walk"
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--fjord)] underline-offset-4 hover:underline"
                >
                  Viking Heritage Village Walk
                </Link>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  Short countryside
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Tvinnefossen or private highlights when you want scenery without
                  a full glacier day. Still one main outing, not a guarantee that
                  every stop will fit.
                </p>
                <Link
                  href="/excursions/tvinnefossen-waterfall"
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--fjord)] underline-offset-4 hover:underline"
                >
                  Tvinnefossen waterfall
                </Link>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  Longer day trips
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Mount Stranda viewpoints or Briksdal Glacier as day trips from
                  Nordfjordeid when hours ashore are confirmed. These are not the
                  village identity.
                </p>
                <Link
                  href="/excursions/briksdal-glacier-discovery"
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--fjord)] underline-offset-4 hover:underline"
                >
                  Briksdal from Nordfjordeid
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[var(--border-light)] bg-surface-muted py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Find your ship</p>
            <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Check when your ship is in Nordfjordeid
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              {nordfjordeidScheduleIntegrity.total} published Nordfjordeid calls
              from {firstLabel} to {lastLabel}. Arrival and departure times shape
              what is realistic ashore. Always confirm with your cruise line.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/ship-schedule" className="btn-outline-dark">
                Open Nordfjordeid ship schedule
              </Link>
              <Link
                href="/one-day-in-nordfjordeid"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--fjord)] underline-offset-4 hover:underline"
              >
                Then plan your hours
              </Link>
            </div>
          </div>
        </section>

        <section id="tours" className="scroll-mt-24 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Excursion options</p>
            <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Experiences already on this site
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              No invented products or prices. Durations are approximate. Keep a
              return buffer. This site does not sell tickets.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featured.map((tour) => (
                <TourCard key={tour.href} {...tour} />
              ))}
            </div>
            {remaining.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {remaining.map((tour) => (
                  <TourCard key={tour.href} {...tour} />
                ))}
              </div>
            ) : null}
            <p className="mt-8">
              <Link
                href="/excursions"
                className="text-sm font-semibold text-[var(--fjord)] underline-offset-4 hover:underline"
              >
                Compare all Nordfjordeid excursions
              </Link>
            </p>
          </div>
        </section>

        <section className="border-y border-[var(--border-light)] bg-[var(--surface)] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Heritage and longer day trips</p>
            <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Two big stops is a stretch, not a timetable result
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Existing one-day notes already treat stacking Sagastad with a full
              Briksdal day trip as something that needs a long, confirmed day.
              Ship duration alone cannot prove it. Confirm each outing separately.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">First time in Nordfjordeid</p>
            <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Useful planning guides
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  href: "/nordfjordeid-port-guide",
                  title: "Cruise port guide",
                  text: "Village layout from the pier toward Sagastad and countryside outings.",
                },
                {
                  href: "/one-day-in-nordfjordeid",
                  title: "One day in Nordfjordeid",
                  text: "Sample shapes for short, classic and longer port calls.",
                },
                {
                  href: "/is-nordfjordeid-worth-visiting",
                  title: "Is Nordfjordeid worth visiting?",
                  text: "Honest context if you are deciding how to spend hours ashore.",
                },
                {
                  href: "/best-time-to-visit-nordfjordeid",
                  title: "Best time to visit",
                  text: "Seasonal context for cruise months already published here.",
                },
              ].map((item) => (
                <li
                  key={item.href}
                  className="border-t border-[var(--border-light)] pt-5"
                >
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    <Link
                      href={item.href}
                      className="underline-offset-4 hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="planner"
          className="scroll-mt-24 border-y border-[var(--border-light)] bg-surface-muted py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Port-day planning</p>
            <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Think in hours, heritage and return buffer
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Use published times as a planning start. This planner helps you
              think through the day. It does not invent Sagastad hours or coach
              operation.
            </p>
            <div className="mt-8">
              <CruisePortDayPlanner />
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Norway beyond Nordfjordeid</p>
            <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Planning other Norwegian ports?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              For multi-port itineraries, the national planning site covers the
              wider Norway cruise picture.
            </p>
            <a
              href={siteConfig.nationalAuthorityUrl}
              className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--fjord)] underline-offset-4 hover:underline"
            >
              Norway Shore Excursions
            </a>
          </div>
        </section>

        <section className="border-y border-[var(--border-light)] bg-[var(--surface)] py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="section-eyebrow">FAQ</p>
            <h2 className="font-display mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Nordfjordeid cruise questions
            </h2>
            <dl className="mt-8 space-y-6">
              {homeFaqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-semibold text-slate-900">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-6 text-slate-600">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-navy py-14 text-white sm:py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Nordfjordeid planning concierge
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
              {siteConfig.contactEmailVerified
                ? `Questions about shaping a Nordfjordeid port day? Email ${siteConfig.contactEmail}.`
                : "A destination email is being prepared. Until then, use the schedule, one-day guide and excursion pages on this site."}
            </p>
            <Link href="/contact" className="btn-primary mt-6">
              Contact
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
