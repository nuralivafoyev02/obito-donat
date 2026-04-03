# Responsive QA Checklist

## Core Breakpoints

- `360px`: verify hero text balance, checkout bottom bar spacing, safe-area padding, and no clipped cards.
- `390px`: verify standard mobile baseline for all primary flows.
- `430px`: verify large-phone spacing, chip wrapping, and bottom sheet comfort.
- `768px`: verify tablet split layouts and sticky summary behavior.
- `1366px`: verify desktop density, sidebar balance, and admin scanning speed.
- `1600px+`: verify cards do not stretch into empty whitespace and layout still feels premium.

## Commerce Flow

- Homepage: hero, featured game row, stat cards, FAQ preview, and final CTA.
- Catalog: search field, chip filters, horizontal overflow, and card wrapping.
- Game page: denomination cards, dynamic account field previews, sticky mobile CTA, and related games.
- Checkout: keyboard-open state, sticky mobile action bar, payment method cards, and summary sidebar.
- Order tracking: stacked timeline on phone, side summary on desktop, and support CTA reachability.

## Account And Admin

- Profile overview, orders, wallet, and settings on phone and laptop.
- Admin dashboard and admin orders on phone, tablet, and laptop.
- Verify admin navigation remains usable without horizontal breakage on mobile.
- Verify admin card lists remain readable without relying on dense tables.

## Interaction And Motion

- Confirm tap targets stay comfortable across all breakpoints.
- Confirm no hover-only critical actions.
- Confirm reduced-motion mode removes nonessential animation.
- Confirm bottom sheets do not cut off on short screens.
- Confirm fixed support CTA does not collide with sticky nav or browser UI.
- Confirm no unexpected layout jump when filters, promos, or product selections change.
