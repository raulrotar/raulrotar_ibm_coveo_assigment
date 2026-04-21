import { renderCategoryListing } from "@/lib/render-category-listing";
import { getCategoryFromSlug } from "@/lib/category-config";

export default async function SurfAccessoriesPage({ searchParams }: { searchParams: Promise<URLSearchParams> }) {
  const category = getCategoryFromSlug("surf-accessories")!;
  return renderCategoryListing(category, searchParams, "https://sports.barca.group/surf-accessories");
}

export const dynamic = "force-dynamic";
