# Folder Structure

```text
game-topup-app/
├─ app/
│  ├─ (public)/
│  ├─ auth/
│  ├─ profile/
│  ├─ admin/
│  ├─ api/
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ not-found.tsx
├─ components/
│  ├─ ui/
│  ├─ shared/
│  ├─ motion/
│  ├─ layout/
│  ├─ home/
│  ├─ catalog/
│  ├─ game/
│  ├─ checkout/
│  ├─ order/
│  ├─ wallet/
│  └─ admin/
├─ config/
│  └─ motion.ts
├─ docs/
│  ├─ route-architecture.md
│  ├─ folder-structure.md
│  ├─ design-system.md
│  ├─ database-schema.md
│  ├─ production-hardening-checklist.md
│  └─ responsive-qa-checklist.md
├─ lib/
│  ├─ auth/
│  ├─ constants/
│  ├─ utils/
│  ├─ formatters/
│  ├─ validation/
│  ├─ supabase/
│  ├─ payments/
│  ├─ suppliers/
│  ├─ data/
│  ├─ orders/
│  └─ server/
├─ public/
│  ├─ icons/
│  ├─ images/
│  └─ og/
├─ scripts/
└─ supabase/
   ├─ migrations/
   └─ seed/
```

## Structural Intent

- `app/` owns route composition and server entry points.
- `components/` contains product-facing UI grouped by page intent rather than by raw primitives alone.
- `config/` holds platform-wide motion tokens.
- `docs/` records product architecture, QA, and hardening guidance.
- `lib/` holds business logic, integrations, validation, and data access.
- `supabase/` keeps production schema and seed data under version control.
