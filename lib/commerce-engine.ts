/**
 * Coveo Headless SSR Commerce Engine Definitions
 *
 * This file is the CORE of the SSR architecture. It defines the Coveo commerce engine
 * and exports 4 specialized engine definitions, each optimized for different page types.
 *
 * **CRITICAL SSR Pattern:**
 * - Must use `@coveo/headless-react/ssr-commerce` (NOT standard `@coveo/headless`)
 * - The SSR package provides server-side state fetching and hydration capabilities
 * - Standard Headless is client-only and won't work with Next.js SSR
 *
 * **The 4 Engine Definitions:**
 * Each page type requires its specific engine definition to optimize the initial state:
 *
 * 1. **searchEngineDefinition**: For search pages (app/search/page.tsx)
 *    - Includes search box, facets, product list, pagination, sort
 *    - Handles query parameters and search state
 *
 * 2. **listingEngineDefinition**: For category/listing pages (app/paddleboards/page.tsx)
 *    - Similar to search but optimized for category browsing
 *    - Pre-configured with category context
 *
 * 3. **recommendationEngineDefinition**: For recommendation widgets
 *    - Lightweight engine for product recommendations
 *    - Used in components like PopularViewed
 *
 * 4. **standaloneEngineDefinition**: For standalone search boxes (app/page.tsx)
 *    - Minimal engine for search box only (no results)
 *    - Used on pages that redirect to search results
 *
 * **Why 4 separate definitions?**
 * - Each page type needs different controllers and state
 * - Reduces initial payload by only including necessary controllers
 * - Improves performance by avoiding unnecessary state fetching
 *
 * **Controller Hooks:**
 * The `engineDefinition.controllers` object provides React hooks for all Coveo controllers.
 * These hooks are used throughout the app to interact with Coveo state (search, facets, etc.)
 *
 * @see lib/fetch-coveo-static-state.ts - Uses these definitions to fetch initial state
 * @see components/providers/providers.tsx - Wraps pages with engine-specific providers
 * @see AGENTS.md - "SSR-Specific Coveo Pattern" section
 */

import { defineCommerceEngine } from "@coveo/headless-react/ssr-commerce";
import engineConfig from "./commerce-engine-config";

// Create the main engine definition with the base configuration
// This returns an object containing all 4 specialized engine definitions
export const engineDefinition = defineCommerceEngine(engineConfig);

// Destructure the 4 specialized engine definitions
// Each is used for a specific page type in the application
export const {
  listingEngineDefinition, // For category/listing pages
  searchEngineDefinition, // For search results pages
  recommendationEngineDefinition, // For recommendation widgets
  standaloneEngineDefinition, // For standalone search boxes
} = engineDefinition;

// Export all definitions as an object for type-safe access
// Used by fetchCoveoStaticState to dynamically select the right engine
export const allEngineDefinitions = {
  recommendationEngineDefinition,
  listingEngineDefinition,
  searchEngineDefinition,
  standaloneEngineDefinition,
};

// Type definitions for type-safe engine selection
export type AvailableCommerceEngineDefinitions = keyof typeof allEngineDefinitions;
export type AvailableRecommendationsSlots = ["popularViewed"];
export type AvailableStaticState<Definition extends AvailableCommerceEngineDefinitions> =
  ReturnType<(typeof engineDefinition)[Definition]["fetchStaticState"]> extends Promise<infer R> ? R : never;

// Export controller hooks for use throughout the application
// These are React hooks that provide access to Coveo state and actions
// Example: useSearchBox() returns search box state and methods like submit()
export const {
  useCart, // Cart state and actions
  useContext, // Commerce context (language, currency, country)
  useSummary, // Search/listing summary (total results, query, etc.)
  useStandaloneSearchBox, // Search box for standalone pages
  useProductList, // Product results list
  useInstantProducts, // Instant search results
  useSearchBox, // Search box with full search functionality
  useParameterManager, // URL parameter synchronization
  useFacetGenerator, // Dynamic facet generation
  useSort, // Sort options and state
  usePagination, // Pagination state and actions
  useProductView, // Product detail view tracking
  usePopularViewed, // Popular viewed recommendations
} = engineDefinition.controllers;
