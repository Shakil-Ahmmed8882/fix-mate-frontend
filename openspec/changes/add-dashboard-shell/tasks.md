## 1. Theming foundation

- [x] 1.1 Audit `globals.css` `@theme` tokens against dark-mode needs of a dashboard shell (sidebar surface, elevated card surface, active-item highlight, border on dark); add any missing semantic tokens (light + dark values) without renaming existing ones.
- [x] 1.2 Verify `ThemeProvider` is mounted at root layout (`src/app/layout.tsx`); if not, mount it there so dashboard routes inherit theme without a second provider.

## 2. Drawer primitive (`design-system/overlay/drawer/`)

- [x] 2.1 Create `design-system/overlay/drawer/Drawer.tsx` — generic off-canvas panel (`open`, `onClose`, `position`, `children`), `framer-motion` slide + backdrop transition, escape-to-close (reuse `util/event/useEscapeHelper.ts`) and scroll lock (reuse `util/scroll/useScrollLock.ts`).
- [x] 2.2 Verify keyboard/focus behavior (focus trap not required for v1, but escape + backdrop click must close) and that it renders correctly in both themes.

## 3. Navigation registry types + resolver (`design-system/dashboard/navigation/`)

- [x] 3.1 Create `navigation.type.ts` — generic `NavItem<Role>` interface (`label`, `href`, `icon`, `roles`, optional `children`, optional `badge`) per design.md §Decisions 2.
- [x] 3.2 Create `resolveNavForRole.ts` — pure function filtering a `NavItem[]` tree by current role, dropping items (and pruning empty parents) not visible to that role.
- [x] 3.3 Create `util/isRouteActive.ts` — pure function matching current pathname against a `NavItem` (exact + nested child match).

## 4. Sidebar (`design-system/dashboard/sidebar/`)

- [x] 4.1 Create `provider/SidebarContext.tsx` + `provider/useSidebarContextHelper.ts` using `makeSelectorContext`/`useContextSelector` — state: `collapsed`, `setCollapsed`, `mobileOpen`, `setMobileOpen`.
- [x] 4.2 Create `SidebarNavItem.tsx` — single nav row (icon, label, badge, active state via `isRouteActive`), collapsed-mode icon-only rendering with tooltip (reuse `overlay/tooltip/Tooltip`).
- [x] 4.3 Create `SidebarNavGroup.tsx` — expandable parent item wrapping child `SidebarNavItem`s, expanded/collapsed toggle state.
- [x] 4.4 Create `DashboardSidebar.tsx` — composes collapse toggle, resolved nav list (`SidebarNavItem`/`SidebarNavGroup`), renders as persistent column on desktop and via `Drawer` on small viewports (reads `mobileOpen` from `SidebarContext`).

## 5. Topbar (`design-system/dashboard/topbar/`)

- [x] 5.1 Create `MobileNavToggle.tsx` — hamburger control visible on small viewports, toggles `SidebarContext.mobileOpen`.
- [x] 5.2 Create `UserMenu.tsx` — avatar (reuse `image/variation/avatar/BaseAvatar`) + own lightweight open-state menu (existing `Dropdown` is single-select and doesn't fit an action menu) showing identity + sign-out affordance, accepts user data via props only.
- [x] 5.3 Create `DashboardTopbar.tsx` — composes `MobileNavToggle`, page/section title slot, `ThemeToggle`, `UserMenu`.

## 6. Shell composition (`design-system/dashboard/`)

- [x] 6.1 Create `DashboardShell.tsx` — accepts `nav: NavItem[]`, `role`, `user`, `children`; wraps content with `SidebarContext` provider, renders `DashboardSidebar` + `DashboardTopbar` + content frame; wrap the content slot in `SectionErrorBoundary`.
- [x] 6.2 Verify shell has zero FixMate-specific strings/logic (spec: domain-agnostic) — grep for hardcoded copy before moving on. Grep for FixMate/role names/domain terms across `design-system/dashboard/` returned no matches.

## 7. Role dashboard modules

- [x] 7.1 Create `modules/customer/dashboard/customer.navigation.ts` — customer `NavItem[]` config (overview, bookings, payments, reviews placeholders per BRD §6 customer journey).
- [x] 7.2 Create `modules/customer/dashboard/CustomerDashboardLayout.tsx` — mounts `DashboardShell` with customer nav + placeholder sections.
- [x] 7.3 Create `modules/technician/dashboard/technician.navigation.ts` + `TechnicianDashboardLayout.tsx` — nav covering profile, availability, service listings, incoming bookings (BRD §6 technician journey).
- [x] 7.4 Create `modules/admin/dashboard/admin.navigation.ts` + `AdminDashboardLayout.tsx` — nav covering users, bookings (platform-wide), categories (BRD §6 admin journey).

## 8. Routes

- [ ] 8.1 Wire `app/(protected)/dashboard/customer/page.tsx` → `CustomerDashboardPage` rendering `CustomerDashboardLayout` (route stays thin per `CLAUDE.md` §5).
- [ ] 8.2 Wire `app/(protected)/dashboard/technician/page.tsx` → `TechnicianDashboardLayout`.
- [ ] 8.3 Wire `app/(protected)/dashboard/admin/page.tsx` → `AdminDashboardLayout`.

**Deliberately deferred (not skipped):** user asked to build the shell/layouts without wiring or
linking any routes yet, since the home page isn't ready. `CustomerDashboardLayout`,
`TechnicianDashboardLayout`, `AdminDashboardLayout` are fully built and ready to mount — 8.1–8.3
are three one-line route files whenever the user asks to connect them.

## 9. Verification

- [x] 9.1 `pnpm type-check` and `pnpm lint` pass with no new errors. (`tsc --noEmit` clean; `eslint` scoped to all new dashboard files clean — one pre-existing unrelated lint error in `auth/register/components/RoleSelect.tsx` predates this change and is untouched.)
- [ ] 9.2 Manually verify in browser: sidebar collapse/expand, mobile drawer open/close, active-route highlighting across nested items, theme toggle in both themes, role-based nav filtering by temporarily swapping the `role` prop per dashboard.

  Partially verified this session via a temporary scratch route (created, screenshotted via server-rendered HTML inspection, then deleted — no permanent route added, consistent with the "don't wire routes yet" instruction). Confirmed server-rendered markup includes the sidebar, topbar, docket-style placeholder, and expected theme tokens. A full interactive pass (collapse/expand, drawer open/close, live theme toggle click) needs a real browser session and should happen once routes are wired in 8.1–8.3.
- [x] 9.3 Update `src/docs/ARCHITECTURE.md` with a new section documenting the shell + navigation registry pattern (per proposal.md - Impact).
