## Why

FixMate has three role dashboards (`/dashboard/customer`, `/dashboard/technician`,
`/dashboard/admin`) planned in `ARCHITECTURE.md` but no dashboard shell exists yet — no sidebar,
no navbar, no shared layout. Each role's page-level work (bookings, availability, user
moderation, …) is blocked without a place to render into. The BRD (§3, §8) requires the app to
"look and feel like a real product" with dashboards that "make the next action obvious," and the
project is meant to be a portfolio showcase, so the shell itself needs premium, polished visual
quality, not just structural scaffolding. It also needs to be reusable: the user wants the same
shell droppable into other projects, which means navigation must be config-driven rather than
hand-wired JSX per role.

## What Changes

- Add a generic, theme-aware **dashboard shell** (sidebar + topbar + content frame) in
  `src/design-system/` — reusable UI, not tied to FixMate's domain, so it is portable to other
  projects unchanged.
- Add a **route registry** — a typed, declarative config (icon, label, href, roles, optional
  children/badge) that is the single source of truth for both the sidebar and the dashboard
  navbar. Adding/removing/reordering a route means editing one config array, never touching
  sidebar or navbar JSX directly.
- Add role-based nav filtering: the shell renders only the nav items permitted for the current
  role (`CUSTOMER` / `TECHNICIAN` / `ADMIN`), driven by the same registry entries.
- Add collapsible sidebar, active-route highlighting, mobile drawer behavior (reusing the
  existing `overlay/drawer` primitive family conventions), user menu, and theme toggle
  (`ThemeToggle` already exists) wired into the topbar.
- Wire `src/modules/<domain>/dashboard/` composition roots (`CustomerDashboardLayout`,
  `TechnicianDashboardLayout`, `AdminDashboardLayout`) that consume the shell + registry and
  render placeholder/empty-state content per section (no booking/business logic — that is future
  module work per `ARCHITECTURE.md` §6).
- Dark theme is fully supported (already partially wired via `ThemeProvider`/`ThemeToggle`);
  this change extends token coverage so the shell looks premium in both themes, dark as a
  first-class default rather than an afterthought.
- Does **not** implement real dashboard data (bookings lists, admin tables, etc.) — those are
  separate future changes per domain. This change only ships the shell + navigation + empty
  page skeletons.
- Does **not** implement auth/middleware route protection (tracked as a separate concern in
  `ARCHITECTURE.md` §5) — the shell accepts a `role` prop/context value; wiring it to real auth
  state is out of scope here.

## Capabilities

### New Capabilities
- `dashboard-shell`: Reusable, module-based sidebar + navbar + content-frame layout system
  (design-system level) with dark/light theming, collapsible sidebar, and mobile drawer support.
- `dashboard-navigation-registry`: Config-driven route registry that drives both sidebar and
  navbar rendering, with role-based filtering, so adding a route is a single config edit.

## Impact

- **New code:** `src/design-system/dashboard/` (shell primitives), `src/design-system/dashboard/navigation/` (registry types + resolver), `src/modules/*/dashboard/` composition roots for customer/technician/admin.
- **Affected docs:** `src/docs/ARCHITECTURE.md` gets a new section documenting the shell + registry pattern once implemented.
- **No backend impact.** No new dependencies — built from existing `package.json` primitives (Tailwind v4, `framer-motion`, `lucide-react`, `use-context-selector`) and existing design-system pieces (`ThemeProvider`, `ThemeToggle`, drawer/overlay conventions, `makeSelectorContext`).
- **No breaking changes** — additive only; no existing routes or components are modified besides `app/layout.tsx` if a provider needs root-level mounting (verified in design.md).
