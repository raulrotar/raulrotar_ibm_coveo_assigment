import { renderCategoryListing } from "@/lib/render-category-listing";
import { getCategoryFromSlug } from "@/lib/category-config";

export default async function PaddleboardsPage({ searchParams }: { searchParams: Promise<URLSearchParams> }) {
  const category = getCategoryFromSlug("paddleboards")!;
  return renderCategoryListing(category, searchParams, "https://sports.barca.group/paddleboards");
}

export const dynamic = "force-dynamic";
