## Why

FixMate has no public-facing landing page yet — `src/app/page.tsx` is still the default
Create Next App scaffold, and there is no `src/modules/` at all. Per the BRD, the app must let
"a first-time visitor go from landing page to a submitted booking without confusion," and the
frontend's whole purpose is to be a showcase-quality piece, not an assignment checkbox. Before any
auth/booking feature work starts, FixMate needs a real, polished home page — with a persistent
site navbar/footer shell and a single deliberate dark appearance — that establishes the visual and
structural pattern (module-based, design-system-first) every later route will follow.

## What Changes

- Add a `src/modules/marketing/home/` feature module rendering the `/` route: hero, value props,
  services overview, how-it-works, trust/social-proof, and final call-to-action sections —
  polished but minimal, no fake data dressed up as real content.
- Add a persistent site chrome (`SiteNavbar`, `SiteFooter`) in `src/design-system/layout/` (global,
  reused by every future route) — navbar includes logo, nav links (Services, How it Works, Become
  a Technician, Login/Register), and a mobile nav drawer; footer includes nav groups, social/legal
  links, and copyright.
- **BREAKING** (from the original toggle-based plan): drop the light/dark toggle entirely in favor
  of a single fixed dark appearance — no `ThemeProvider`, no persistence, no system-preference
  branching. `globals.css` collapses to one dark token block.
- Update `src/app/layout.tsx` to real FixMate metadata (title/description) and wrap children with
  `SiteNavbar` and `SiteFooter`.

## Capabilities

### New Capabilities
- `home-page`: The public marketing home page at `/` — hero, value props, services overview,
  how-it-works, social proof, final CTA — built as a self-contained module composed from the
  design system.
- `site-theme`: A single fixed dark appearance applied platform-wide via the root layout, with no
  toggle or system-preference branching.
- `site-chrome`: The persistent navbar and footer shell (navigation links, mobile drawer, footer
  link groups) shared across all current and future pages.

### Modified Capabilities
(none — no existing specs to modify; this repo has no prior specs)

## Impact

- **New code:** `src/modules/marketing/home/**`, `src/design-system/layout/navbar/**`,
  `src/design-system/layout/footer/**`, `src/design-system/theme/**`.
- **Modified files:** `src/app/layout.tsx` (metadata + provider/chrome wiring), `src/app/page.tsx`
  (renders the new home layout), `src/app/globals.css` (theme token additions only).
- **Dependencies:** none added — build entirely on what's already in `package.json`
  (`framer-motion`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`); no
  `next-themes` or other new library per CLAUDE.md §1.4.
- **No backend/API impact** — this is a static marketing page; no React Query usage (no server
  data on this page yet).
