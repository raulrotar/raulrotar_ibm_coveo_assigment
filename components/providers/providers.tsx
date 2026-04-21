"use client";

import {
  listingEngineDefinition,
  searchEngineDefinition,
  standaloneEngineDefinition,
  recommendationEngineDefinition,
} from "@/lib/commerce-engine";
import { buildProviderWithDefinition } from "@coveo/headless-react/ssr-commerce";
import { MockServerCartProvider } from "./server-cart-provider";

/**
 * ListingProvider - For category/listing pages
 */
export const ListingProvider = buildProviderWithDefinition(listingEngineDefinition);

/**
 * SearchProvider - For search results pages
 */
export const SearchProvider = buildProviderWithDefinition(searchEngineDefinition);

/**
 * RecommendationProvider - For recommendation widgets
 */
export const RecommendationProvider = buildProviderWithDefinition(recommendationEngineDefinition);

/**
 * StandaloneProvider - For standalone search boxes
 */
export const StandaloneProvider = buildProviderWithDefinition(standaloneEngineDefinition);

/**
 * MockServerCartProvider - Cart state provider using server actions
 */
export { MockServerCartProvider };
