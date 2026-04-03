# Route Architecture

## Public Commerce

- `/`: premium mobile-first homepage with hero, featured games, stats, trust, promo, and FAQ preview.
- `/catalog`: searchable catalog with genre chips, supplier badges, and fast entry to game flows.
- `/game/[slug]`: game-specific landing page with dynamic account fields, denomination picker, FAQ, and sticky checkout CTA.
- `/checkout/[gameSlug]`: mobile-first checkout shell with dynamic form, promo application, payment method selection, sticky mobile summary, and desktop sidebar.
- `/order/[orderId]`: tracking surface that separates payment state from fulfillment state and shows a full event timeline.
- `/success`: post-payment success view with fulfillment messaging and direct tracking link.
- `/failed`: payment or routing failure view with retry, fallback, and support options.
- `/promos`: active campaigns, bundles, promo rules, and loyalty messaging.
- `/support`: support intake, escalation options, SLAs, and contact surfaces.
- `/faq`: global commerce FAQ plus game-specific quick links.
- `/terms`: terms for digital goods sales and account use.
- `/privacy`: privacy and data handling notice.

## Auth

- `/auth/login`: email or password login entry for returning users.
- `/auth/register`: new account registration.
- `/auth/callback`: Supabase auth callback handler.

## Customer Area

- `/profile`: account overview with loyalty metrics, quick actions, and saved identities.
- `/profile/orders`: order history with mobile cards and desktop filters.
- `/profile/wallet`: wallet balance, transaction timeline, and top-up entry.
- `/profile/settings`: personal settings, notification preferences, and security.

## Admin

- `/admin`: operational dashboard with payment, fulfillment, and support visibility.
- `/admin/orders`: lifecycle management for all orders with mobile card fallback and detail drawer.
- `/admin/products`: product and denomination management.
- `/admin/games`: game catalog and field schema management.
- `/admin/suppliers`: supplier routing, health, and fallback settings.
- `/admin/payments`: payment providers, fee visibility, and reconciliation.
- `/admin/promos`: promo lifecycle management.
- `/admin/users`: customer account and risk review.
- `/admin/tickets`: support ticket inbox.
- `/admin/analytics`: conversion, revenue, and supplier performance.
- `/admin/settings`: platform configuration, site settings, and operational toggles.

## API

- `/api/games/list`: list active games with catalog metadata.
- `/api/products/by-game`: list products and account fields for a selected game.
- `/api/checkout/quote`: price calculation, fees, promo application, and wallet offsets.
- `/api/checkout/create-order`: order creation, payment initialization, and fulfillment enqueueing after payment.
- `/api/orders/[orderId]`: read a normalized order with timeline.
- `/api/payments/uzum/init`: direct Uzum payment initialization endpoint.
- `/api/payments/octo/init`: direct Octo payment initialization endpoint.
- `/api/payments/uzum/webhook`: payment status webhook normalization and verification.
- `/api/payments/octo/webhook`: payment status webhook normalization and verification.
- `/api/suppliers/buypin/create`: direct BuyPin fulfillment endpoint for ops and testing.
- `/api/suppliers/unipin/create`: direct UniPin fulfillment endpoint for ops and testing.
- `/api/suppliers/manual/create`: create manual fulfillment tasks.
- `/api/suppliers/buypin/webhook`: BuyPin status updates.
- `/api/suppliers/unipin/webhook`: UniPin status updates.
- `/api/order/reconcile`: order, payment, and fulfillment reconciliation.
- `/api/promo/apply`: promo validation helper.
- `/api/wallet/topup`: wallet funding entry.
- `/api/health`: runtime health and integration readiness.
