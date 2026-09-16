import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { ShipScheduleMonthCards } from "@/components/ship-schedule-month-cards";
import {
  formatScheduleDate,
  getNordfjordeidMonthSummaries,
  nordfjordeidScheduleIntegrity,
  scheduleDisclaimer,
  shipScheduleHubPath,
} from "@/lib/nordfjordeid-schedules";
import { imageAlts, siteImages } from "@/lib/site-images";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Nordfjordeid Cruise Ship Schedule",
  description:
    "Browse Nordfjordeid cruise ship schedules by month. View arrival times, departure times, and cruise lines visiting Nordfjordeid, Norway to plan your shore day.",
  path: shipScheduleHubPath,
});

export default function ShipScheduleHubPage() {
  const months = getNordfjordeidMonthSummaries();
  const firstLabel = nordfjordeidScheduleIntegrity.firstDate
    ? formatScheduleDate(nordfjordeidScheduleIntegrity.firstDate)
    : "";
  const lastLabel = nordfjordeidScheduleIntegrity.lastDate
    ? formatScheduleDate(nordfjordeidScheduleIntegrity.lastDate)
    : "";

  return (
    <ContentPage
      title="Nordfjordeid cruise ship schedule"
      lead={`Published calls for Nordfjordeid from ${firstLabel} to ${lastLabel}. Find your month, check arrival and departure times, then decide whether Viking heritage, a short countryside outing or a longer day trip fits.`}
      heroImage={siteImages.hero}
      heroImageAlt={imageAlts.hero}
      pagePath={shipScheduleHubPath}
      pageDescription={metadata.description as string}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Ship schedule" },
      ]}
      ctaTitle="Plan your Nordfjordeid port day"
      ctaText="Once you know your hours ashore, start with Sagastad Viking heritage when the call is short, or weigh longer countryside and glacier day trips carefully."
      ctaHref="/one-day-in-nordfjordeid"
      ctaButtonLabel="Plan your Nordfjordeid day"
      relatedLinks={[
        { label: "Nordfjordeid shore excursions", href: "/excursions" },
        { label: "One day in Nordfjordeid", href: "/one-day-in-nordfjordeid" },
        { label: "Port guide", href: "/nordfjordeid-port-guide" },
        {
          label: "Is Nordfjordeid worth visiting?",
          href: "/is-nordfjordeid-worth-visiting",
        },
      ]}
    >
      <section>
        <p className="rounded border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          {scheduleDisclaimer}
        </p>
        <p className="mt-4 text-base leading-7 text-slate-700">
          This local timetable is filtered from the Norway Shore Excursions
          master schedule: {nordfjordeidScheduleIntegrity.total} Nordfjordeid
          calls, {nordfjordeidScheduleIntegrity.byYear["2026"] ?? 0} in 2026,{" "}
          {nordfjordeidScheduleIntegrity.byYear["2027"] ?? 0} in 2027 and{" "}
          {nordfjordeidScheduleIntegrity.byYear["2028"] ?? 0} in 2028, across{" "}
          {nordfjordeidScheduleIntegrity.uniqueShips} ships.
        </p>
      </section>

      <section>
        <h2>Browse by month</h2>
        <ShipScheduleMonthCards months={months} />
      </section>

      <section>
        <h2>Why ship times matter in Nordfjordeid</h2>
        <p>
          A short call usually suits Sagastad, the Myklebust Ship and harbour
          time. Tvinnefossen and private highlights need a little more margin.
          Briksdal Glacier and Mount Stranda are longer day trips from this pier,
          not the village identity. Always leave a clear buffer before all
          aboard.
        </p>
        <p>
          Continue to{" "}
          <Link href="/one-day-in-nordfjordeid">one day in Nordfjordeid</Link>,{" "}
          <Link href="/excursions">excursion options</Link>, the{" "}
          <Link href="/nordfjordeid-port-guide">port guide</Link>, or{" "}
          <Link href="/is-nordfjordeid-worth-visiting">
            is Nordfjordeid worth visiting?
          </Link>
          .
        </p>
      </section>
    </ContentPage>
  );
}
