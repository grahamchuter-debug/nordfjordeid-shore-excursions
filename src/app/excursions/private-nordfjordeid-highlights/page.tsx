import type { Metadata } from "next";

import { ExcursionDetailPage } from "@/components/excursion-detail-page";
import { privateNordfjordeidHighlightsExcursion } from "@/lib/excursions/private-nordfjordeid-highlights";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: privateNordfjordeidHighlightsExcursion.metaTitle,
  description: privateNordfjordeidHighlightsExcursion.metaDescription,
  path: privateNordfjordeidHighlightsExcursion.path,
  ogImage: privateNordfjordeidHighlightsExcursion.heroImage,
  ogImageAlt: privateNordfjordeidHighlightsExcursion.heroImageAlt,
});

export default function PrivateNordfjordeidHighlightsPage() {
  return (
    <ExcursionDetailPage excursion={privateNordfjordeidHighlightsExcursion} />
  );
}
