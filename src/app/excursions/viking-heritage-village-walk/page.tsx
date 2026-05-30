import type { Metadata } from "next";

import { ExcursionDetailPage } from "@/components/excursion-detail-page";
import { vikingHeritageVillageWalkExcursion } from "@/lib/excursions/viking-heritage-village-walk";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: vikingHeritageVillageWalkExcursion.metaTitle,
  description: vikingHeritageVillageWalkExcursion.metaDescription,
  path: vikingHeritageVillageWalkExcursion.path,
  ogImage: vikingHeritageVillageWalkExcursion.heroImage,
  ogImageAlt: vikingHeritageVillageWalkExcursion.heroImageAlt,
});

export default function VikingHeritageVillageWalkPage() {
  return (
    <ExcursionDetailPage excursion={vikingHeritageVillageWalkExcursion} />
  );
}
