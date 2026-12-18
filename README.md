# Urban 2 World

Marketing and booking-request website for Nairobi walking, heritage, museum, and matatu experiences. Built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Three.js. Fonts are self-hosted through Fontsource, so production builds do not contact Google Fonts.

## Requirements

- Node.js 20.9 or newer (Node.js 22 is used in CI)
- npm 10.9.8 (recorded in `packageManager`)

## Local development

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The development server does not require additional services; booking requests are handed off to WhatsApp, email, or phone.

## Environment and deployment

`NEXT_PUBLIC_SITE_URL` must be an absolute HTTP(S) **origin** with no path, query, or hash. A trailing slash is normalized away.

- Local development defaults to `http://localhost:3000` when the variable is absent.
- Production builds require the variable and fail fast when it is missing or invalid.
- Only `https://urban2world.com` is indexable. Other origins receive `noindex` metadata and a disallow-all `robots.txt`, preventing previews from competing with production.

Production build example:

```bash
export NEXT_PUBLIC_SITE_URL=https://urban2world.com
npm run build
npm run start
```

For every preview deployment, set `NEXT_PUBLIC_SITE_URL` to that preview's exact public origin. Do not reuse the production URL on staging.

## Commands

```bash
npm run dev          # Next.js development server
npm run build        # Production build (requires NEXT_PUBLIC_SITE_URL)
pm run start         # Serve the production build
npm run lint         # ESLint with zero warnings allowed
npm run typecheck    # Strict TypeScript checking
npm test             # Vitest unit and component tests
npm run test:watch   # Vitest watch mode
npx playwright install chromium
npm run test:e2e     # Chromium flows, reduced motion, and axe WCAG scans
npm audit --audit-level=high
```

CI runs lint, typecheck, unit/component tests, a production build, dependency audit, Playwright, and axe on pushes and pull requests. Dependabot checks npm dependencies and GitHub Actions weekly; review major updates and run the full CI suite before merging.

## Content ownership

### Tours and prices

Edit `src/data/tours.ts` for experiences, stops, FAQs, and pricing tiers.

- `TourExperience.pricingTierIds` controls which tiers appear in the estimator and structured-data offers.
- `PricingTier.category` drives adult/child accompaniment validation. Review these categories whenever rates or audience rules change.
- Children under 6 require a paying adult tier in the same request.
- Guest counts are limited to 20 per tier in the UI; larger groups should be discussed directly.
- Prices are estimates for a WhatsApp request, not live availability or a confirmed booking. Do not add `InStock` structured data without a real availability source.

### Images and claims

- Current photographs are labeled as illustrative because their provenance and venue identity have not been verified. Replace them with owned or properly licensed photographs of the actual places and people when available.
- Shared source paths, visual alt descriptions, and disclosure captions live in `src/data/imageContent.ts`; tour-specific captions live in `src/data/tours.ts`.
- Alt text must describe the image itself, not merely the adjacent heading. Keep a visible illustrative caption until provenance is verified, then update both the asset and its description together.
- Update `heroImageWidth`, `heroImageHeight`, and the default social-image dimensions when replacing assets. Data tests compare these values with the real JPEG files.
- The homepage traveler stories are illustrative planning scenarios, not customer testimonials. Do not convert them into quotations or reviews without permission and attribution.
- Avoid absolute safety, availability, response-time, and “zero surprises” claims unless the operation can substantiate them.

### Contact details

Contact details are centralized in `src/config/site.ts`. The legacy site used inconsistent phone/WhatsApp destinations, so verify the current number and WhatsApp ownership before every release. Send a real test message after changing them.

## Accessibility and motion

- The booking planner uses a native modal dialog, locks body scrolling, and restores trigger focus.
- Every estimator instance generates unique field IDs with React `useId`.
- Landmark tabs support Arrow keys, Home, and End; disclosures have explicit control/region relationships.
- Three.js scenes lazy-mount near the viewport, stop animation frames offscreen or in hidden documents, and redraw statically for reduced-motion users.
- Playwright includes axe scans and a reduced-motion canvas regression test. Keep these checks enabled when changing interactive components.

## Project map

```text
src/app/                 Routes, metadata, robots, and sitemap
src/components/booking/  Booking state, native modal, and estimator UI
src/components/three/    Lazy canvases, Three.js scenes, and shared scene runtime
src/components/tours/    Accessible tabs, explorers, and accordions
src/data/tours.ts        Tour, stop, price, image-caption, and FAQ content
src/data/imageContent.ts Shared image paths, alt text, and provenance disclosures
src/lib/booking.ts       Pure pricing, validation, and message logic
src/lib/socialMetadata.ts Consistent Open Graph and Twitter metadata
src/config/site.ts       Environment, contact, URL, and formatting configuration
tests/e2e/               Playwright and axe browser tests
```
