## Context

See `proposal.md` for motivation. Relevant current state:

- `src/app/layout.tsx` is the CNA default (no theme, no chrome, generic metadata).
- `src/app/globals.css` defines tokens (`--background`, `--foreground`, `--primary`, etc.) with a
  single `@media (prefers-color-scheme: dark)` override block — no explicit toggle mechanism.
- `src/design-system/` already has `shared-context/makeSelectorContext` + `useContextSelector`
  (CLAUDE.md §8 factory pattern), `guard/ShowIf`, `typography/Heading`, `button/BaseButton`,
  `layout/wrapper/{CustomSuspense,error/SectionErrorBoundary}`, `dropdown/Dropdown`. No navbar,
  footer, or theme primitives exist yet.
- No `src/modules/` directory exists yet — this change creates the first one.
- No new dependencies allowed (CLAUDE.md §1.4); no `next-themes`.

## Goals / Non-Goals

**Goals:**
- Establish the reusable pattern (module shape, design-system chrome, theme system) that every
  later route builds on.
- Ship a home page and global chrome that look production-grade, per BRD §8 success criteria.
- Theme toggle with zero flash-of-wrong-theme and no new dependency.

**Non-Goals:**
- No real backend data on the home page (no React Query usage here — service categories are
  static/illustrative content per the `home-page` spec's trust-section scenario).
- No auth wiring — Login/Register links point at routes that may not exist yet (route stubs are
  out of scope; only the home page + chrome are in scope here).
- No mobile app / native concerns (BRD non-goal).

## Decisions

### 1. Theme mechanism: `data-theme` attribute + inline pre-hydration script, no library
Add `--color-scheme` resolution via a `data-theme="light"|"dark"` attribute on `<html>`, with CSS
using `:root[data-theme="dark"]` overrides that take precedence over the existing
`prefers-color-scheme` media query (which remains as the no-JS/no-stored-preference fallback).

A tiny inline `<script>` in `app/layout.tsx` (before hydration) reads `localStorage.theme`,
falling back to `matchMedia('(prefers-color-scheme: dark)')`, and sets `data-theme` synchronously
— this is what prevents flash-of-wrong-theme (site-theme spec, "No flash of incorrect theme").
This is the standard no-dependency approach and avoids adding `next-themes`, consistent with
CLAUDE.md §1.4 ("No new libraries").

**Alternative considered:** `next-themes` — rejected solely because it's not in `package.json` and
the rule is to use only what's installed; the manual approach is ~20 lines and fully covers the
spec's requirements.

### 2. Theme state: Context (UI state) via `makeSelectorContext`, not React Query
Theme is pure UI state (CLAUDE.md §8), so it lives in `src/design-system/theme/` as:
- `ThemeContext.ts` — `makeSelectorContext<{ theme: "light"|"dark"; setTheme, toggleTheme }>`
- `ThemeProvider.tsx` — owns the state, syncs to `localStorage` + `data-theme` on change
- `useTheme.ts` — `use<Feature>ContextHelper`-style hook wrapping `useContextSelector`

Placed under `design-system/theme/` (not a module) because it's global chrome infrastructure used
by the navbar toggle and, later, every page — matches CLAUDE.md §4's "globally reusable UI →
design-system" rule.

### 3. Navbar/footer live in `design-system/layout/`, home content lives in `modules/marketing/home/`
Per CLAUDE.md §4, the navbar/footer are **globally reusable UI**, not page-specific, so they
belong in `design-system/layout/navbar/` and `design-system/layout/footer/` (singular `layout/`,
matching the existing `layout/wrapper/` folder). The home page's own sections (hero, services
overview, how-it-works, trust, final CTA) are page-specific and live in
`modules/marketing/home/sections/`.

`marketing` is the domain (per CLAUDE.md's `modules/<domain>/<sub-domain>/<feature>/` shape) since
future public pages (`/about`, `/services` browsing) plausibly join it later; `home/` is the one
page inside it for this change.

### 4. No `services/queries|mutations` folders for this module
The home page renders static/illustrative section content (per spec: categories, steps, trust
copy) — there is no backend endpoint being consumed yet (BRD §9 / ARCHITECTURE.md §4 shows
`GET /api/services` as the future home data source, not yet integrated). Per CLAUDE.md §7, the
2-file service split exists to wrap real API calls; inventing one for static arrays would violate
"don't design for hypothetical future requirements." When real service data is wired in, add
`services/queries/marketing.service.ts` + `.service.hooks.ts` then — not now.

### 5. Mobile nav drawer built from scratch using existing primitives, not a new dependency
`design-system/overlay/drawer` doesn't exist yet per current tree (only `dropdown/Dropdown.tsx`
exists at top level, no `overlay/` folder confirmed present). Build `MobileNavDrawer` inside
`design-system/layout/navbar/` using `framer-motion` (already installed) for the slide-in
animation, rather than introducing a generalized overlay/drawer system speculatively — CLAUDE.md
§9 says build the primitive only when it's genuinely needed elsewhere; one consumer doesn't
justify a new global `overlay/drawer/`.

## Risks / Trade-offs

- **[Risk] Inline theme script duplicates logic also expressed in the ThemeProvider** → Mitigation:
  keep the inline script to the minimal read-localStorage-or-matchMedia-and-set-attribute logic;
  `ThemeProvider` reads the already-set `data-theme` on mount instead of recomputing, so there's
  one resolution algorithm, expressed twice only because one instance must run pre-hydration.
- **[Risk] Login/Register nav links point to routes that don't exist yet** → Mitigation: point
  them at `/auth/login` and `/auth/register` per ARCHITECTURE.md §4's planned route map, so no
  rework is needed once those routes land; a 404 today is acceptable and expected per BRD scope
  (auth flow is future work).
- **[Risk] "Trust/social proof" section could look fake if not labeled carefully** → Mitigation:
  spec requires illustrative content to be clearly presented as such (e.g. generic phrasing, no
  invented named testimonials attributed to real people).

## Migration Plan

No data migration. Rollout is additive: new module + new design-system folders + edits to
`layout.tsx`/`page.tsx`/`globals.css`. Revert path is a straight git revert of the change's commits
since nothing else depends on these files yet.
