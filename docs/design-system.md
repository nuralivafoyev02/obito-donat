# Design System

## Brand Direction

- Dark premium base with deep slate surfaces and controlled blue-cyan energy accents.
- Compact, legible typography tuned for fast reading on 360px to 430px phones.
- App-like surfaces with softened corners, blurred glass panels, and crisp borders.
- Motion emphasizes confidence and continuity rather than spectacle.

## Typography

- Display: `Sora`
- Body/UI: `Manrope`
- Hero mobile: `28px` to `34px`
- Hero desktop: `40px` to `52px`
- Page titles: `20px` to `24px` mobile, `24px` to `32px` desktop
- Body: `13px` to `14px`
- Supporting text: `12px` to `13px`
- Meta and chips: `11px` to `12px`

## Layout Principles

- Mobile-first spacing baseline with thumb-zone CTA placement.
- Sticky bottom action areas on commerce flows.
- Card stacks on phone, progressive split layouts on tablet and desktop.
- Safe-area aware paddings for sticky bars and drawers.
- Desktop preserves the premium compact visual language instead of stretching phone layouts.

## Core Tokens

- Background: deep blue-black gradient with radial brand glow.
- Surface: layered translucent cards with subtle blur.
- Accent: electric blue for selection and primary CTAs.
- Support accent: cyan for data highlights and secondary emphasis.
- Success: green with calm contrast.
- Warning: gold for pending and review states.
- Danger: vivid red for hard failures.

## Motion

- Shared timing and spring tokens in `config/motion.ts`.
- Page entrances use quick fade-up motion.
- Selection state changes use subtle scale and glow.
- Sheets, drawers, and sticky bars use spring-based transitions.
- Reduced motion mode disables nonessential transitions globally.

## Responsive Behavior

- `360px`: stack-first, compressed spacing, bottom bars always visible.
- `390px`: standard phone density and primary design baseline.
- `430px`: large-phone layouts gain more breathable cards and chip rows.
- Tablet: split content and summary where it improves scanning.
- `1366px+`: denser grids, persistent summaries, hover states, and ops layouts.
