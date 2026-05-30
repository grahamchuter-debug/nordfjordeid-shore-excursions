import type { Metadata } from "next";

import { ExcursionDetailPage } from "@/components/excursion-detail-page";
import { tvinnefossenWaterfallExcursion } from "@/lib/excursions/tvinnefossen-waterfall";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: tvinnefossenWaterfallExcursion.metaTitle,
  description: tvinnefossenWaterfallExcursion.metaDescription,
  path: tvinnefossenWaterfallExcursion.path,
  ogImage: tvinnefossenWaterfallExcursion.heroImage,
  ogImageAlt: tvinnefossenWaterfallExcursion.heroImageAlt,
});

export default function TvinnefossenWaterfallPage() {
  return (
    <ExcursionDetailPage excursion={tvinnefossenWaterfallExcursion} />
  );
}
