## Context

See proposal.md - Why. Relevant current state:

- `src/design-system/` already has the primitives this shell composes from: `theme/ThemeProvider`
  + `ThemeToggle` (light/dark via `data-theme` attribute + localStorage), `shared-context/makeSelectorContext`
  + `useContextSelector` (the required Context pattern per `CLAUDE.md` §8), `layout/wrapper/error/SectionErrorBoundary`,
  `tabs/`, `dropdown/`, `image/variation/avatar/*`, `guard/ShowIf`.
- No `overlay/drawer` exists yet despite being referenced in `CLAUDE.md` §9's target tree — this
  change creates it, since the mobile sidebar needs it and no other feature has claimed it first.
- No `src/modules/` exist yet. `react-query`, `zod`, `@tanstack/react-form`, shadcn/ui are not
  installed and are **not needed** for this change — the shell is pure layout/navigation state,
  no server data.
- Route protection middleware and real auth state are out of scope (ARCHITECTURE.md §5); the
  shell and registry accept `role`/`user` as data, not as something they derive.

## Goals / Non-Goals

**Goals:**
- One shell, reused by all three role dashboards, with zero FixMate-specific logic baked into
  `design-system/dashboard/`.
- One navigation registry file per role-dashboard module (not one global file) so each domain
  owns its own routes, but all three are read through the same typed resolver/shape — "config
  edit, not JSX edit" applies within each module.
- Dark theme is the visually primary theme (per user request), light theme fully supported too.
- Premium visual bar: real elevation/blur, motion via existing `framer-motion` dependency,
  generous spacing — not a bare admin-template look.

**Non-Goals:**
- No real data (bookings, users, categories) rendered — placeholder/empty states only.
- No auth/middleware wiring — `role` is passed in by the composition root for now (a static value
  or simple local state), to be replaced by real auth state in a future change.
- No new dependencies.

## Decisions

### 1. Shell lives in `src/design-system/dashboard/`, not `src/modules/`
It contains no FixMate copy or business logic (per spec `dashboard-shell` "domain-agnostic"
requirement), so it belongs in the design system, matching `CLAUDE.md` §4's "globally reusable
UI → `src/design-system/`" rule. This is also what makes it portable to other projects: copy the
folder, no module dependencies come with it.

```text
design-system/dashboard/
├── DashboardShell.tsx              ← composition: sidebar + topbar + content frame
├── sidebar/
│   ├── DashboardSidebar.tsx
│   ├── SidebarNavItem.tsx
│   ├── SidebarNavGroup.tsx         ← expandable parent w/ children
│   └── provider/
│       ├── SidebarContext.tsx      ← makeSelectorContext: collapsed, mobileOpen
│       └── useSidebarContextHelper.ts
├── topbar/
│   ├── DashboardTopbar.tsx
│   ├── UserMenu.tsx
│   └── MobileNavToggle.tsx
├── navigation/
│   ├── navigation.type.ts          ← NavItem, NavRole shape (spec: registry entries typed)
│   └── resolveNavForRole.ts        ← pure function: (registry, role) => visible NavItem[]
└── util/
    └── isRouteActive.ts            ← matches current pathname incl. nested children
```

### 2. Navigation registry: one array per dashboard module, shared type from design-system
`navigation.type.ts` (design-system, generic) exports `NavItem`:

```ts
interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon | CustomIconComponent;
  roles: Role[];            // generic Role type param, not hardcoded to FixMate roles
  children?: NavItem[];
  badge?: string | number;
}
```

Each dashboard module (`modules/customer/dashboard/`, `modules/technician/dashboard/`,
`modules/admin/dashboard/`) declares its own `<domain>.navigation.ts` config file (FixMate's
actual routes/copy/roles live here, not in design-system) and passes it into `DashboardShell`.
`resolveNavForRole` (generic, design-system) filters by role — this is the one place role
filtering happens, so sidebar/topbar components never contain role `if` branches.

**Alternative considered:** one global cross-role registry file. Rejected — mixes customer/tech/
admin route ownership in one file, harder to keep "singular folder, one concept" (`CLAUDE.md` §4),
and couples the generic shell package to FixMate's specific role names.

### 3. Sidebar/mobile-drawer state via Context (IDs/flags, not entities) per `CLAUDE.md` §8
`SidebarContext` carries only `{ collapsed, setCollapsed, mobileOpen, setMobileOpen }` — UI state,
no server entities, consistent with the existing `makeSelectorContext` + `useContextSelector`
pattern already used by `ThemeProvider` and `MultipageModalContext`.

### 4. Mobile drawer built new at `design-system/overlay/drawer/`
`CLAUDE.md` §9 already lists `overlay/drawer/` in the target tree but it doesn't exist yet. Built
here as a generic `Drawer` (position, open, onClose, children) using `framer-motion` for the
slide/backdrop transition — reused by `DashboardSidebar` on small viewports, but itself has no
dashboard-specific code, so it's usable for any future off-canvas need.

### 5. Active-route matching as a pure utility, not per-component logic
`isRouteActive(pathname, item)` centralizes the "exact match or nested child match" rule so both
`SidebarNavItem` and `SidebarNavGroup` call the same function — avoids the two places drifting.

### 6. Composition roots per role, in each domain's `dashboard/` sub-module
```text
modules/customer/dashboard/CustomerDashboardLayout.tsx
modules/technician/dashboard/TechnicianDashboardLayout.tsx
modules/admin/dashboard/AdminDashboardLayout.tsx
```
Each imports `DashboardShell`, its own `<domain>.navigation.ts`, and renders its section content
(currently empty-state placeholders per section, per `NoResultFoundWrapper`-style pattern) — this
change does not add real queries, so each section renders a simple "coming soon" placeholder, not
a skeleton tied to a real query (no query exists yet to drive `CustomSuspense`).

Routes stay thin per `CLAUDE.md` §5:
```tsx
export default function CustomerDashboardPage() {
  return <CustomerDashboardLayout />;
}
```

### 7. Theming: extend tokens, don't fork them
Dark styling is added by extending the existing `@theme` tokens in `globals.css` (semantic tokens
already exist: `bg-card`, `text-foreground`, etc. per `SectionErrorBoundary`'s usage) rather than
introducing shell-specific color variables. Any new token needed (e.g. sidebar-specific surface
elevation) is added to the existing `@theme` block, named semantically, dark variant included.

## Risks / Trade-offs

- **[Risk]** Building `overlay/drawer/` as part of this change slightly expands scope beyond "just
  a dashboard." → **Mitigation:** kept generic and minimal (slide + backdrop only); it's a
  prerequisite the spec requires (mobile drawer behavior), not incidental scope creep.
- **[Risk]** Without real auth, `role` passed into each composition root could drift from actual
  logged-in role once auth lands. → **Mitigation:** isolate the prop at the top of each
  `*DashboardLayout.tsx` so swapping in real auth state later is a one-line change per layout.
- **[Risk]** Per-module navigation config (vs. one global file) means three files to keep in sync
  if a shared route (e.g., account settings) appears in multiple roles. → **Mitigation:** shared
  entries can be defined once in a small `modules/shared/dashboard/` config and spread into each
  domain's array; not needed until a real duplicate case appears (YAGNI for now).

## Migration Plan

Purely additive — no existing route or component is modified except a possible root-level
provider mount in `app/layout.tsx` if `SidebarContext`/`ThemeProvider` need root placement
(verify `ThemeProvider` is already mounted there; add `SidebarContext` at the dashboard route
group layout level instead, since sidebar state is dashboard-only, not global). No rollback
concerns beyond reverting the new files/route group.

## Open Questions

- Exact icon set per nav item (which Lucide icon per route) — cosmetic, decided during
  implementation without affecting the registry shape or specs.
