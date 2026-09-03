import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { siteConfig } from "@/lib/site-config";
import { imageAlts, siteImages } from "@/lib/site-images";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About Nordfjordeid Shore Excursions",
  description:
    "About Nordfjordeid Shore Excursions: independent cruise-port planning for Sagastad Viking heritage, the Myklebust Ship, fjord village scenery and published ship schedules.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <ContentPage
      title="About Nordfjordeid Shore Excursions"
      lead="An independent planning site for cruise passengers calling at Nordfjordeid. Viking heritage first, then realistic fjord scenery options, plus published ship schedules."
      heroImage={siteImages.hero}
      heroImageAlt={imageAlts.hero}
      pagePath="/about"
      pageDescription={metadata.description as string}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About" },
      ]}
      ctaTitle="Start with your Nordfjordeid day"
      ctaText="Check the ship schedule, then explore Viking heritage, countryside and longer day-trip options that fit your hours ashore."
      ctaHref="/ship-schedule"
      ctaButtonLabel="Check ship schedule"
      showShipReassurance={false}
      relatedLinks={[
        { label: "Contact", href: "/contact" },
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
      ]}
    >
      <section>
        <h2>What this site is</h2>
        <p>
          Nordfjordeid Shore Excursions helps cruise passengers plan a realistic
          day in Nordfjordeid: Sagastad and the Myklebust Ship, Tvinnefossen,
          private highlights, Mount Stranda viewpoints, Briksdal Glacier as a day
          trip from this pier, and published ship-call information drawn from the
          Norway Shore Excursions master schedule.
        </p>
      </section>

      <section>
        <h2>What this site is not</h2>
        <ul>
          <li>Not a cruise line, coach operator or port authority</li>
          <li>Not an official tourism board</li>
          <li>Not a live booking checkout</li>
          <li>Not a guarantee of berth, timings or ticket availability</li>
          <li>Not an Olden or Loen clone dressed as Nordfjordeid</li>
        </ul>
      </section>

      <section>
        <h2>National context</h2>
        <p>
          For multi-port Norway planning, see{" "}
          <a href={siteConfig.nationalAuthorityUrl}>Norway Shore Excursions</a>.
          This site stays focused on Nordfjordeid.
        </p>
        <p>
          <Link href="/contact">Contact</Link>
          {" · "}
          <Link href="/privacy">Privacy</Link>
          {" · "}
          <Link href="/terms">Terms</Link>
        </p>
      </section>
    </ContentPage>
  );
}
