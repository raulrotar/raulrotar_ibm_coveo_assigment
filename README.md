# Next.js Coveo Headless SSR Commerce

A small training project that demonstrates how to build a Coveo-powered commerce experience in Next.js using server-side rendering (SSR). It shows how Coveo state is prepared on the server, hydrated on the client, and extended with custom project features such as category pages, a server-side cart, and search-driven navigation.

## Project Overview

This project uses `@coveo/headless-react/ssr-commerce` to render commerce pages with server-fetched Coveo state. The goal is to load pages with meaningful content on the first request while keeping the client-side Coveo experience interactive after hydration.

## How Headless SSR Works in This Project

The SSR flow is intentionally simple:

1. **Middleware runs first** in [`middleware.ts`](middleware.ts).
   It creates the required `coveo_visitorId` cookie and sets the `x-href` header used for request context.

2. **Request context is built** in [`lib/navigator-context-provider.ts`](lib/navigator-context-provider.ts).
   This gives Coveo the visitor and navigation information it needs.

3. **The correct engine is selected** in [`lib/commerce-engine.ts`](lib/commerce-engine.ts).
   The project defines separate engines for search, listing, recommendation, and standalone pages.

4. **Static state is fetched on the server** in [`lib/fetch-coveo-static-state.ts`](lib/fetch-coveo-static-state.ts).
   The server prepares the initial Coveo state before the page is sent to the browser.

5. **The page is hydrated with a provider** from [`components/providers/providers.tsx`](components/providers/providers.tsx).
   The client receives the server-generated state and continues as a normal interactive Headless application.

## Key Added Changes

### Specialized engine definitions

Instead of using a single generic engine, this project defines four engine configurations in [`lib/commerce-engine.ts`](lib/commerce-engine.ts). This keeps each page type focused on the controllers and state it actually needs.

### Reusable category and listing rendering

[`lib/render-category-listing.tsx`](lib/render-category-listing.tsx) centralizes the logic used by category pages such as [`app/paddleboards/page.tsx`](app/paddleboards/page.tsx). This makes it easier to add more category routes while keeping SSR behavior consistent.

### Server-side cart with server actions

The cart implementation uses server actions in [`lib/cart-actions.ts`](lib/cart-actions.ts) and a wrapper provider in [`components/providers/server-cart-provider.tsx`](components/providers/server-cart-provider.tsx). Cart data is stored in httpOnly cookies, which keeps the flow server-driven and fits well with SSR.

### Search box redirect cleanup

[`components/search-box.tsx`](components/search-box.tsx) handles search redirects and clears the redirect state after navigation with `afterRedirection()`. This is important so future searches continue to work correctly.

## Important Notes

- **Middleware is required.** Without [`middleware.ts`](middleware.ts), Coveo requests will not have the visitor context they need.
- **Pages must be dynamic.** Coveo SSR depends on request-time data, so pages use `export const dynamic = "force-dynamic"`.
- **Use the SSR package.** Imports should come from `@coveo/headless-react/ssr-commerce`.
- **Search pages must read URL parameters correctly.** URL state is deserialized before building the search experience.
- **Server state must be fetched before hydration.** The provider layer depends on both the static state and navigator context returned from the server.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before running against a real Coveo organization, update the credentials in [`lib/commerce-engine-config.ts`](lib/commerce-engine-config.ts).

## Useful Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run format` - Format the codebase

## Main Files

```text
middleware.ts
lib/commerce-engine.ts
lib/fetch-coveo-static-state.ts
lib/navigator-context-provider.ts
lib/render-category-listing.tsx
lib/cart-actions.ts
components/providers/providers.tsx
components/providers/server-cart-provider.tsx
components/search-box.tsx
```
