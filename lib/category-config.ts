// lib/category-config.ts

export type CategorySlug = "surf-accessories" | "paddleboards" | "toys";

export interface CategoryConfig {
  slug: CategorySlug;
  displayName: string;
  categoryValue: string;
}

const categories: Record<CategorySlug, CategoryConfig> = {
  "surf-accessories": {
    slug: "surf-accessories",
    displayName: "Surf Accessories",
    categoryValue: "Surf Accessories",
  },
  paddleboards: {
    slug: "paddleboards",
    displayName: "Paddleboards",
    categoryValue: "Paddleboards",
  },
  toys: {
    slug: "toys",
    displayName: "Toys",
    categoryValue: "Toys",
  },
};

export function getCategoryFromSlug(slug: string): CategoryConfig | null {
  return categories[slug as CategorySlug] || null;
}

export function isValidCategorySlug(slug: string): slug is CategorySlug {
  return slug in categories;
}

export const allCategorySlugs: CategorySlug[] = Object.keys(categories) as CategorySlug[];
