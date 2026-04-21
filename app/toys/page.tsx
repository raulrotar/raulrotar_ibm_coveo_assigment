import { renderCategoryListing } from "@/lib/render-category-listing";
import { getCategoryFromSlug } from "@/lib/category-config";

export default async function ToysPage({ searchParams }: { searchParams: Promise<URLSearchParams> }) {
  const category = getCategoryFromSlug("toys")!;
  return renderCategoryListing(category, searchParams, "https://sports.barca.group/toys");
}

export const dynamic = "force-dynamic";
