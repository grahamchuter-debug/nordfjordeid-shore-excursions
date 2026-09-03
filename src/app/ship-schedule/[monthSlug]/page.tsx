import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContentPage } from "@/components/content-page";
import { ShipScheduleTable } from "@/components/ship-schedule-table";
import {
  formatMonthLabel,
  getNordfjordeidEntriesForMonthKey,
  getNordfjordeidMonthKeysWithCalls,
  getNordfjordeidMonthSummaries,
  monthKeyToSlug,
  monthSlugToKey,
  scheduleDisclaimer,
  shipScheduleHubPath,
  shipScheduleMonthPath,
} from "@/lib/nordfjordeid-schedules";
import { imageAlts, siteImages } from "@/lib/site-images";
import { buildPageMetadata } from "@/lib/site-metadata";

type MonthPageProps = {
  params: Promise<{ monthSlug: string }>;
};

export function generateStaticParams() {
  return getNordfjordeidMonthKeysWithCalls().map((monthKey) => ({
    monthSlug: monthKeyToSlug(monthKey),
  }));
}

export async function generateMetadata({
  params,
}: MonthPageProps): Promise<Metadata> {
  const { monthSlug } = await params;
  const monthKey = monthSlugToKey(monthSlug);
  if (!monthKey) return {};
  const label = formatMonthLabel(monthKey);
  return buildPageMetadata({
    title: `Nordfjordeid Cruise Ship Schedule ${label}`,
    description: `View the Nordfjordeid cruise ship schedule for ${label} including arrival times, departure times, and cruise lines visiting Nordfjordeid, Norway.`,
    path: shipScheduleMonthPath(monthSlug),
  });
}

export default async function NordfjordeidShipScheduleMonthPage({
  params,
}: MonthPageProps) {
  const { monthSlug } = await params;
  const monthKey = monthSlugToKey(monthSlug);
  if (!monthKey) notFound();

  const entries = getNordfjordeidEntriesForMonthKey(monthKey);
  if (entries.length === 0) notFound();

  const label = formatMonthLabel(monthKey);
  const otherMonths = getNordfjordeidMonthSummaries().filter(
    (m) => m.slug !== monthSlug,
  );

  return (
    <ContentPage
      title={`Nordfjordeid cruise schedule: ${label}`}
      lead={`${entries.length} published ship call${entries.length === 1 ? "" : "s"} for ${label}. Find your vessel, note arrival and departure, then choose a realistic Nordfjordeid plan.`}
      heroImage={siteImages.hero}
      heroImageAlt={imageAlts.hero}
      pagePath={shipScheduleMonthPath(monthSlug)}
      pageDescription={`Nordfjordeid cruise ship schedule for ${label}.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Ship schedule", href: shipScheduleHubPath },
        { label },
      ]}
      ctaTitle="Plan your Nordfjordeid port day"
      ctaText="Use your hours ashore to choose between Viking heritage, a short countryside outing or a longer day trip, with a clear return buffer."
      ctaHref="/one-day-in-nordfjordeid"
      ctaButtonLabel="Plan your Nordfjordeid day"
      relatedLinks={[
        { label: "All months", href: shipScheduleHubPath },
        { label: "Explore excursions", href: "/excursions" },
        { label: "Port guide", href: "/nordfjordeid-port-guide" },
        { label: "One day in Nordfjordeid", href: "/one-day-in-nordfjordeid" },
      ]}
    >
      <section>
        <p className="rounded border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          {scheduleDisclaimer}
        </p>
      </section>

      <section>
        <h2>{label} ship calls</h2>
        <ShipScheduleTable entries={entries} />
      </section>

      <section>
        <h2>Next: turn your date into a plan</h2>
        <p>
          Once you know roughly how long you have ashore, choose one main
          experience that fits. Ship times alone cannot prove that a long glacier
          day trip will also leave room for Sagastad on the same call.
        </p>
        <ul>
          <li>
            <Link href="/one-day-in-nordfjordeid">One day in Nordfjordeid</Link>
          </li>
          <li>
            <Link href="/excursions">Nordfjordeid shore excursions</Link>
          </li>
          <li>
            <Link href="/nordfjordeid-port-guide">
              Nordfjordeid cruise port guide
            </Link>
          </li>
          <li>
            <Link href="/is-nordfjordeid-worth-visiting">
              Is Nordfjordeid worth visiting?
            </Link>
          </li>
        </ul>
      </section>

      <section>
        <h2>Other Nordfjordeid months</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {otherMonths.map((month) => (
            <li key={month.slug}>
              <Link href={shipScheduleMonthPath(month.slug)}>
                {month.label} · {month.callCount} calls
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ContentPage>
  );
}
