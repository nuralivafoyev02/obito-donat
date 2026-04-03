# Database Schema

## Core Tables

- `users`
- `games`
- `game_fields`
- `products`
- `supplier_products`
- `orders`
- `order_items`
- `payment_transactions`
- `fulfillment_events`
- `supplier_configs`
- `payment_provider_configs`
- `promo_codes`
- `promo_redemptions`
- `user_wallets`
- `wallet_transactions`
- `support_tickets`
- `site_settings`

## Supporting Tables

- `saved_player_accounts`
- `favorite_games`
- `integration_logs`

## Modeling Rules

- Orders model payment state and fulfillment state independently.
- Webhook and adapter payloads store raw JSON for auditability.
- All mutable tables include `updated_at` with trigger-based refresh.
- Payment and supplier actions support idempotency keys and external reference uniqueness.
- Supplier routing is product-aware so the same game can have different preferred vendors by denomination.
