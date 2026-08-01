# FixMate Frontend — Architecture / SRS

> Technical companion to [BRD.md](./BRD.md). This is the "what & how it's built" doc — routes,
> API mapping, data layer, and the state of the build. Update this whenever the folder structure
> or API integration changes; keep `CLAUDE.md` (project root) as the always-loaded coding-rules
> file and put deep detail here instead.

## 1. System Context

FixMate frontend is a Next.js (App Router) app that consumes the **FixMate backend API**
(Node/Express/Prisma/PostgreSQL, deployed on Vercel). The backend is a separate repository;
this frontend never talks to the database directly — everything goes through the REST API.

- **Backend live URL:** `https://fixmate-backend-hazel.vercel.app`
- **Backend API reference:** see the backend README (`/api` prefix, JWT bearer auth,
  `{ success, message, errorDetails }` error shape).
- Booking state machine, payment verification (Stripe signed webhook), and role permissions are
  **enforced server-side**. The frontend reflects state; it does not re-implement these rules.

## 2. Tech Stack (as installed)

Per root `package.json` at time of writing:

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 (CSS-first, `globals.css`, no `tailwind.config.ts`)
- **Server state:** `@tanstack/react-query` v5 · **Forms:** `@tanstack/react-form` + `zod`
- **UI:** shadcn/ui (`src/components/ui` — `input`, `label`, `radio-group`) + `design-system/`
- **Utility libs:** `clsx`, `tailwind-merge`, `class-variance-authority`, `dayjs`,
  `framer-motion`, `use-context-selector`, `@base-ui/react`, `tw-animate-css`
- **Icons:** `lucide-react`
- **Package manager:** pnpm

No JWT-decoding library is installed or needed — `modules/auth/shared/util/jwt.util.ts` decodes
a token's payload with a dependency-free base64url implementation (no signature verification;
the backend is the only party that verifies signatures). Keep it that way per `CLAUDE.md` §1.4.

## 3. Current Build State

As of 2026-08-01, this repo has:

- A substantial **design system** at `src/design-system/` — buttons, calendar, time picker,
  dropdown, tabs, toast, modal (multipage), pagination (infinite scroll + offset), avatar
  variations, skeleton/placeholder, tooltip, alert, badge, typography, shared-context helpers
  (`makeSelectorContext`), an off-canvas `overlay/drawer/Drawer`, and a full `dashboard/` shell
  (sidebar + topbar + navigation registry — see §9).
- **Auth is fully wired to the live backend**: `src/modules/auth/` (login, register,
  forgot-password, reset-password) calls the real API, persists the session, and redirects by
  role. See §5 for the session/route-protection design.
- `src/proxy.ts` (Next 16 renamed `middleware.ts` → `proxy.ts`) guards every route by auth state
  and role — see §5.
- `src/modules/marketing/home/` (landing page), `src/modules/service/browse/` (public
  service/technician browsing — still on mock data), and `src/modules/technician/profile/`
  (public technician profile — mock data) exist as UI.
- `src/modules/customer/dashboard/`, `src/modules/technician/dashboard/`,
  `src/modules/admin/dashboard/` each have a composition root (`<Role>DashboardLayout`), wired to
  routes under `app/dashboard/<role>/**` and guarded by `proxy.ts`, but still render **mock data**
  (`data/*.data.ts` files) — no React Query hooks against booking/service/payment/review/admin
  endpoints yet.
- `src/lib/api-client.ts` (thin fetch wrapper) and the react-query/react-form/zod/shadcn stack
  are installed and in use by the auth module only so far.

Treat the design system as the toolkit to build features on top of — check §9 of `CLAUDE.md`
before adding any new global primitive; most low-level UI needs likely already exist here. The
next real gap is wiring the dashboard sections (bookings, payments, reviews, services, admin
users/categories) to live endpoints instead of their `data/*.data.ts` mocks.

## 4. Route Map → Backend Endpoint

Planned App Router structure (routes stay thin per `CLAUDE.md` §5 — they import a
`<Feature>HomeLayout` / `<Feature>DetailsLayout` and pass params only):

| Route | Purpose | Backend endpoint(s) |
|---|---|---|
| `/` | Home — featured services | `GET /api/services` |
| `/services` | Browse & filter services/technicians | `GET /api/services`, `GET /api/technicians`, `GET /api/categories` |
| `/technicians/[id]` | Technician profile + booking CTA | `GET /api/technicians/:id` |
| `/auth/register` | Role selection & registration | `POST /api/users/register` |
| `/auth/login` | Login | `POST /api/auth/login` |
| `/dashboard/customer` | Customer overview, bookings, payments | `GET /api/bookings`, `GET /api/payments` |
| `/dashboard/customer/bookings/[id]/pay` | Payment initiation | `POST /api/payments/create` |
| `/payment/success`, `/payment/cancel` | Payment outcome | URL params / session only, no direct API call |
| `/dashboard/technician` | Technician overview, availability | `GET /api/technician/profile`, `GET /api/technician/availability` |
| `/dashboard/technician/bookings` | Manage incoming bookings | `GET /api/technician/bookings`, `PATCH /api/technician/bookings/:id` |
| `/dashboard/admin` | Admin overview, user management | `GET /api/admin/users`, `GET /api/admin/bookings` |
| `/dashboard/admin/categories` | Category management | `GET /api/admin/categories`, `POST /api/admin/categories` |

Full backend endpoint list (all modules — auth, users, services, technicians, categories,
bookings, payments, reviews, admin) is in the backend README; don't duplicate it here — link to
it if it's vendored into this repo, otherwise treat the backend repo as the source of truth.

## 5. Auth, Sessions & Route Protection

Roles: `CUSTOMER`, `TECHNICIAN` chosen at registration; `ADMIN` is seeded only, never
self-registerable. Full design lives in `modules/auth/shared/` (portable — see §10) and
`src/proxy.ts` (project-specific glue). Summary:

**Backend contract** (verified directly against the live backend, not just the Postman docs):
- `POST /api/auth/login` and `POST /api/auth/register`→login return `{ accessToken, refreshToken,
  user: { id, name, email, role } }` in the JSON body, **and** the backend separately sets its own
  `accessToken` / `refreshToken` cookies scoped to *its own domain* (`HttpOnly; Secure;
  SameSite=None`). Those backend-domain cookies are irrelevant to this frontend — the browser
  never round-trips them back to the backend through our server-side `fetch` calls — so the
  frontend maintains its **own** first-party session cookies instead (see below).
- `POST /api/auth/refresh-token` authenticates the caller via a cookie literally named
  `refreshToken` (not our own cookie name) and returns a new `{ accessToken }` only — the refresh
  token itself is not rotated. `BACKEND_REFRESH_COOKIE_NAME` in `auth-cookies.ts` exists
  specifically to forward our stored refresh token under the name the backend expects.
- Access token JWT payload shape (decoded, not verified, by `token.util.ts`): `{ userId, email,
  role, iat, exp }`.

**Our own session cookies** (`modules/auth/shared/config/auth-cookies.ts`):
`fixmate_access_token` / `fixmate_refresh_token`, `httpOnly`, `sameSite: lax`, `secure` in
production. Set/cleared only from server code (`session.actions.ts`, `"use server"`) since
`httpOnly` cookies can't be written client-side.

**Login/register flow:**
1. `useLoginMutation()` (or `useRegisterMutation()`, which registers then immediately logs in —
   register alone returns no tokens) calls the backend, then calls the `createSession()` server
   action to persist our own cookies.
2. The form's `onSubmit` then calls `getPostLoginRedirectPath(session)` (reads `session.user.role`
   from the JSON body — no decode needed yet, we have it already) and does a client-side
   `router.push` + `router.refresh()` to the role's dashboard.

**`src/proxy.ts`** (Next 16 renamed `middleware.ts` → `proxy.ts` — see the bundled Next.js docs
under `node_modules/next/dist/docs` before assuming pre-16 middleware APIs) runs on every route
except `_next/static`, `_next/image`, `favicon.ico`, and `/api/*` (matcher in `proxy.ts`).
Classification comes from `modules/auth/shared/config/route-registry.ts`'s two small allowlists
(`PUBLIC_ROUTES`, `AUTH_ROUTES`) — everything else is protected by default, since there are far
fewer public/auth routes than protected ones:

1. **Auth routes** (`/auth/login`, `/auth/register`, `/auth/forgot-password`,
   `/auth/reset-password`): if the caller already has a valid access token, redirect to their
   dashboard instead of showing the auth page again.
2. **Public routes** (`/`, `/services`, `/technicians`, `/payment`): always allowed.
3. **Everything else** (protected, chiefly `/dashboard/**`):
   - Valid access token → decode its role, check the request path against
     `ROLE_DASHBOARD_PREFIX[role]`; a customer hitting `/dashboard/technician/**` gets
     `NextResponse.rewrite("/not-found")` (renders `app/not-found.tsx`), not a redirect.
   - No/expired access token but a refresh token cookie present → call the backend refresh
     endpoint (forwarding it under `BACKEND_REFRESH_COOKIE_NAME`), set the new access cookie on
     the response, then apply the same role check.
   - Neither token valid → redirect to `/auth/login` and clear both cookies.

This was verified end-to-end against the live backend with `curl` (dev server + real login token,
covering: unauth → protected redirects to login; public routes pass through unauthenticated;
authenticated customer allowed on `/dashboard/customer`, 404-rewritten on
`/dashboard/technician`; authenticated visit to `/auth/login` redirects to `/dashboard/customer`;
missing-access-token-but-valid-refresh-token silently refreshes and sets a new cookie; no tokens
or a garbage refresh token redirects to login with cookies cleared).

**Service layer note:** unlike other feature modules (one `service.ts`/`service.hooks.ts` pair
per page, per `CLAUDE.md` §7), all five auth operations (login, register, forgot-password,
reset-password, logout) are consolidated into a single
`modules/auth/shared/services/auth.service.ts` + `auth.service.hooks.ts` pair — an intentional
exception because every auth flow is "the same API surface," not five unrelated pages. Each
export is separated by a divider comment per `CLAUDE.md` §6.4. `session.actions.ts` stays
separate — it's cookie plumbing, not a backend API call.

**Not yet done:** dashboards don't hydrate a real "current user" (name/email/avatar in
`UserMenu`) — each `<Role>DashboardLayout` still passes a hardcoded mock `user` object. Wiring
`GET /api/auth/me` (or decoding the session cookie server-side) into those layouts, plus wiring
`useLogoutMutation()` (already built, in the shared `auth.service.hooks.ts` above) into each
`UserMenu`'s `onSignOut`, is the next auth-adjacent task.

## 6. Data Layer Mapping (per `CLAUDE.md` §7)

Each backend resource becomes a `modules/<domain>/.../services/{queries,mutations}/` pair once
its feature is built. Planned initial domain split:

```text
modules/
├── auth/                 (register, login, logout, me)
├── service/              (public service browsing, technician's own services CRUD)
├── technician/           (public technician profile, technician's own profile/availability)
├── booking/              (customer booking flow, technician booking management)
├── payment/              (Stripe checkout creation, payment history)
├── review/               (review submission)
└── admin/
    ├── user/             (list, ban/unban)
    └── category/         (list, create)
```

Cache keys (`API_KEYS`) should mirror this split — e.g. `API_KEYS.SERVICE_LIST`,
`API_KEYS.BOOKING_LIST`, `API_KEYS.TECHNICIAN_PROFILE`. Centralize them in one file per domain's
`shared/` or a top-level `lib/api-keys.ts` — decide when the first service/hook pair is written,
don't scaffold cache keys ahead of the code that uses them.

## 7. Booking Status → UI Action Matrix

See BRD §7 for the full badge-color table. Implementation note: this matrix should live as a
single source-of-truth lookup (e.g. `getBookingStatusConfig(status, role)`) in
`modules/booking/shared/util/`, not duplicated inline across the customer and technician booking
list components.

## 8. Payment Flow (frontend responsibility)

1. Customer hits "Pay Now" on an `ACCEPTED` booking → `POST /api/payments/create` →
   backend returns a Stripe Checkout URL.
2. Redirect the browser to that URL (Stripe-hosted, off our domain — no card handling here).
3. Stripe redirects back to `/payment/success` or `/payment/cancel` based on outcome.
4. The actual `PAID` status flip happens via the backend's signed webhook — **the frontend must
   not treat arrival at `/payment/success` as proof of payment.** Poll or refetch the booking
   (`GET /api/bookings/:id`) to confirm status before showing a "paid" state.

## 9. Dashboard Shell & Navigation Registry

Each role dashboard (`/dashboard/customer`, `/dashboard/technician`, `/dashboard/admin`) is built
from a shared, domain-agnostic shell rather than three hand-rolled layouts:

```text
design-system/dashboard/
├── DashboardShell.tsx              ← sidebar + topbar + content frame composition
├── sidebar/                        ← DashboardSidebar, SidebarNavItem, SidebarNavGroup, SidebarContext
├── topbar/                         ← DashboardTopbar, UserMenu, MobileNavToggle
├── navigation/                     ← NavItem<Role> type + resolveNavForRole()
└── util/isRouteActive.ts
```

`DashboardShell` contains **no FixMate-specific logic or copy** — it takes `nav`, `role`, `user`,
and `children` as props, so it can be copied into another project unmodified. Each role owns its
own routes in a `<role>.navigation.ts` config file:

```text
modules/customer/dashboard/customer.navigation.ts      → CustomerDashboardLayout
modules/technician/dashboard/technician.navigation.ts  → TechnicianDashboardLayout
modules/admin/dashboard/admin.navigation.ts            → AdminDashboardLayout
```

**Adding a dashboard route is a one-line config edit** — append a `NavItem` (label, href, icon,
`roles`, optional `children`/`badge`) to the relevant `<role>.navigation.ts` array. Both the
sidebar and any future navbar consumer read from the same array via `resolveNavForRole(nav, role)`
— no sidebar/navbar component ever branches on role directly. Nested entries (an entry with
`children`) render as an expandable `SidebarNavGroup`.

Sidebar collapse/mobile-drawer state lives in `SidebarContext` (IDs/flags only, via
`makeSelectorContext`, per `CLAUDE.md` §8) — never in the nav config itself. The mobile drawer
reuses the new generic `design-system/overlay/drawer/Drawer` primitive (slide + backdrop,
escape-to-close, scroll lock) rather than the site navbar's bespoke `MobileNavDrawer`, so the two
don't duplicate the same interaction pattern.

`role`/`user` are currently passed into each `<Role>DashboardLayout` as a **hardcoded mock object**
— routes are wired and guarded by `proxy.ts` (§5), but the layouts don't yet hydrate the real
logged-in user. See §5's "Not yet done" note.

## 10. Open Technical Decisions

- i18n (`app/[lang]/...` in the generic folder structure) — not required by the assignment brief;
  dropped the `[lang]` segment; not planned unless multi-language becomes an actual requirement.
- `proxy.ts` decodes the access token's role claim without verifying its signature (dependency-free
  `jwt.util.ts`, no `jsonwebtoken`/`jose`). This is fine for **UX routing only** — every real
  authorization decision still happens backend-side on the actual API call, so a tampered token
  can only self-misroute the UI, not access another role's data. Don't let this justify skipping
  server-side checks anywhere else.
- No admin "who am I" hydration or logout wiring in the dashboard shells yet — see §5.
- `openspec/changes/add-auth-module/` documents the original auth-*pages* proposal (forms/UI only;
  explicitly deferred session + middleware to "a separate future change"). That change is what §5
  now implements but the OpenSpec change itself hasn't been archived — do that in a follow-up
  `/opsx:archive` pass rather than leaving it perpetually "proposed" once its scope is fully done.

## 11. Change Log

- 2026-07-31 — Initial architecture doc written against the design-system-only starting state.
- 2026-07-31 — Added the dashboard shell + navigation registry (§9); documented that
  `modules/auth/` and `modules/marketing/home/` are in progress.
- 2026-08-01 — Auth wired to the live backend end-to-end: session cookies, role-based redirect,
  `proxy.ts` route guard with refresh-on-expiry (§5). Updated §2/§3 to reflect the now-installed
  data-layer stack and the dashboards' still-mocked data.
