import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { JsonLd } from "@/components/json-ld";
import { TourCard } from "@/components/tour-card";
import {
  featuredVikingTour,
  nordfjordeidTourCards,
  nordfjordeidTourListItems,
} from "@/lib/nordfjordeid-tours";
import { buildPageMetadata } from "@/lib/site-metadata";
import { buildItemListSchema } from "@/lib/site-schema";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "Nordfjordeid Excursions, All Shore Tours for Cruise Passengers",
  description:
    "Browse all Nordfjordeid shore excursions for cruise passengers: Briksdal Glacier, Mount Stranda viewpoints, Viking heritage walks, Tvinnefossen waterfall, and private highlights tours.",
  path: "/excursions",
  ogImage: siteImages.briksdalGlacier,
  ogImageAlt: imageAlts.briksdalGlacier,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Excursions" },
] as const;

const relatedLinks = [
  { label: "Nordfjordeid port guide", href: "/nordfjordeid-port-guide" },
  { label: "One day in Nordfjordeid", href: "/one-day-in-nordfjordeid" },
  {
    label: "Is Nordfjordeid worth visiting?",
    href: "/is-nordfjordeid-worth-visiting",
  },
] as const;

const faqs = [
  {
    question:
      "What is the best Nordfjordeid excursion for first-time cruise visitors?",
    answer:
      "The Viking Heritage and Village Walk at Sagastad is the signature choice for short and medium calls. Briksdal Glacier Discovery is the longer nature day trip when you have six or more hours ashore. For a middle option, try Tvinnefossen Waterfall.",
  },
  {
    question: "How do I choose between Nordfjordeid shore excursions?",
    answer:
      "Match the tour to your hours ashore: Viking heritage suits under-three-hour calls; Tvinnefossen and private highlights suit 3 to 4 hours; Mount Stranda may fit 4 to 6 hours; Briksdal Glacier day trips suit 6 to 8 hours. Use the port-day planner on the homepage.",
  },
  {
    question: "Do all Nordfjordeid excursions depart near the cruise port?",
    answer:
      "Yes. Featured tours meet in Nordfjordeid village centre near the cruise pier, typically within a few minutes of where you come ashore.",
  },
] as const;

export default function ExcursionsIndexPage() {
  return (
    <>
      <JsonLd data={[buildItemListSchema(nordfjordeidTourListItems)]} />
      <ContentPage
        title="Nordfjordeid Excursions"
        lead="Every cruise-friendly shore excursion in Nordfjordeid, Briksdal Glacier, Mount Stranda viewpoints, Viking heritage, waterfall scenery, and private touring, with return-to-ship timing in mind."
        heroImage={pageMeta.ogImage}
        heroImageAlt={pageMeta.ogImageAlt}
        pagePath={pageMeta.path}
        pageDescription={pageMeta.description}
        breadcrumbs={breadcrumbs}
        relatedLinks={relatedLinks}
        faqs={faqs}
        ctaTitle="Need help choosing a Nordfjordeid tour?"
        ctaText="Use the port-day planner on the homepage to match tours to your ship's timetable."
        ctaHref="/#planner"
        ctaButtonLabel="Open port-day planner"
        belowHero={
          <section className="border-b bg-surface-muted">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <div className="mb-8">
                <TourCard
                  href={featuredVikingTour.href}
                  image={featuredVikingTour.image}
                  imageAlt={featuredVikingTour.imageAlt}
                  title={featuredVikingTour.title}
                  description={featuredVikingTour.description}
                  badge={featuredVikingTour.badge}
                  highlight="viking"
                />
              </div>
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
            </div>
          </section>
        }
      >
        <section>
          <h2>Compare Nordfjordeid shore excursions</h2>
          <p>
            Nordfjordeid is defined by Viking heritage at Sagastad - start
            there for short and medium port calls. Briksdal Glacier and Mount
            Stranda suit longer schedules. Private highlights tours adapt to
            your group and timetable.
          </p>
          <p>
            For port-day planning tools and tier-based recommendations, use the{" "}
            <Link href="/#planner">port-day planner</Link> on the homepage.
          </p>
        </section>
      </ContentPage>
    </>
  );
}
