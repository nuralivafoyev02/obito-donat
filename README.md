# Obito Topup

Premium mobile-first game top-up marketplace for Uzbekistan, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Supabase-ready schema, and modular payment plus supplier layers.

## What’s Included

- Mobile-first public commerce flow for homepage, catalog, game detail, checkout, order tracking, promos, support, FAQ, terms, and privacy.
- Customer area with profile overview, order history, wallet, and settings.
- Responsive admin panel with dashboard, orders, games, products, suppliers, payments, promos, users, tickets, analytics, and settings.
- Payment provider layer with normalized adapters for Uzum and Octo.
- Supplier and fulfillment layer with BuyPin, UniPin, and manual fallback adapters.
- Order lifecycle that separates payment success from fulfillment success.
- Supabase schema, migrations, and seed data for digital goods commerce operations.
- Responsive design tokens, motion tokens, and shared UI kit.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- Framer Motion
- Zod
- React Hook Form
- Supabase schema and helpers

## Project Structure

- Route architecture: [docs/route-architecture.md](/Users/admin/Desktop/obito-donat/docs/route-architecture.md)
- Folder structure: [docs/folder-structure.md](/Users/admin/Desktop/obito-donat/docs/folder-structure.md)
- Design system: [docs/design-system.md](/Users/admin/Desktop/obito-donat/docs/design-system.md)
- Database schema overview: [docs/database-schema.md](/Users/admin/Desktop/obito-donat/docs/database-schema.md)
- Production checklist: [docs/production-hardening-checklist.md](/Users/admin/Desktop/obito-donat/docs/production-hardening-checklist.md)
- Responsive QA checklist: [docs/responsive-qa-checklist.md](/Users/admin/Desktop/obito-donat/docs/responsive-qa-checklist.md)

## Key Architecture Notes

- Public routes are server components by default, with client components only for interactive layers like filters, checkout, bottom sheets, and animated shells.
- Checkout quote calculation is centralized so price, fees, promo discount, and wallet usage stay normalized.
- Payment adapters return normalized payment statuses and webhook results.
- Supplier adapters return normalized fulfillment statuses and can fail independently from payment.
- Reconciliation logic can revisit paid but not-yet-fulfilled orders.
- Admin access is protected by basic auth through the app `proxy`.

## Environment

Copy [`.env.example`](/Users/admin/Desktop/obito-donat/.env.example) and fill in:

- Supabase project URL and keys
- Uzum credentials
- Octo credentials
- Supplier credentials
- Admin basic auth credentials

## Database

- Initial schema migration: [supabase/migrations/20260403220000_initial_schema.sql](/Users/admin/Desktop/obito-donat/supabase/migrations/20260403220000_initial_schema.sql)
- Seed data: [supabase/seed/seed.sql](/Users/admin/Desktop/obito-donat/supabase/seed/seed.sql)

Apply them with your normal Supabase migration workflow.

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

`npm run build` is pinned to the verified webpack path in this environment because Turbopack hit a sandbox-specific panic during CSS processing.

## Verified

- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Notes

- Payment sandbox fallback is enabled by default so the checkout and order flow remain testable without live credentials.
- Octo adapter includes live request wiring for `prepare_payment` plus webhook normalization.
- Uzum adapter is structured for the merchant integration layer and runs in sandbox fallback mode by default inside this project setup.
