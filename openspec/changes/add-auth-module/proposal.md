## Why

FixMate has no auth flow yet — no login, register, forgot-password, or reset-password UI, and none
of the planned data-layer dependencies (`@tanstack/react-query`, `@tanstack/react-form`, `zod`,
shadcn/ui) are installed. Every user journey in the BRD (customer, technician, admin) starts at
auth, so it's the natural first feature module and the first to need the data-layer stack
`ARCHITECTURE.md` already earmarked. Beyond FixMate's own needs, auth UI is the most-repeated
module across personal projects — building it as a self-contained, portable module now pays off
every time it's reused.

## What Changes

- Install the data-layer stack: `@tanstack/react-query`, `@tanstack/react-form`, `zod`; initialize
  shadcn/ui (`src/components/ui`) with the primitives auth forms need (input, label, button,
  checkbox as needed — reuse `design-system/button` where it already fits).
- Add `src/lib/api-client.ts`: a thin fetch wrapper handling base URL, `Authorization: Bearer`
  header injection, and the backend's `{ success, message, errorDetails }` error shape.
- Build a self-contained, portable auth module at `src/modules/auth/` covering four pages: login,
  register (with role selection: `CUSTOMER` / `TECHNICIAN`), forgot password, reset password.
  Dark-theme-enabled, minimal-but-premium visual polish per BRD §8 success criteria ("looks and
  feels like a real product").
  - Module owns its own types, Zod schemas, service/hook pairs, and presentational components; it
    depends only on generic primitives (`design-system/`, `components/ui/`, `lib/api-client.ts`)
    and never on other feature modules — so the folder can be copied into another Next.js +
    Tailwind v4 + shadcn project with minimal edits (swap the API base URL / endpoint paths).
  - No client-side session/token storage decisions beyond what login/register need to hand off to
    the app shell — refresh-token cookie handling and `/api/auth/me` hydration are consumed here
    but owned by a future session/middleware change, not re-derived.
- Wire the module into real routes: `/auth/login`, `/auth/register`, `/auth/forgot-password`,
  `/auth/reset-password` (route files stay thin per `CLAUDE.md` §5 — import the module's layout,
  pass params).
- Add a shared `(auth)` route group layout (e.g. split-screen or centered card on a dark
  background) so all four pages share one visual shell without duplicating chrome.

**Not included** (explicitly out of scope for this change):
- Next.js Middleware route protection / role-gating of `/dashboard/**` — a separate future change
  once dashboards exist.
- Global auth/session state (e.g. "who is the current user" app-wide) — this change only covers
  the four auth *pages* and their form-to-API flow.

## Capabilities

### New Capabilities
- `auth-module`: Portable login / register / forgot-password / reset-password UI module — forms,
  client-side validation, API integration, loading/error/success states, and the shared dark-theme
  visual shell.

### Modified Capabilities
_None — no existing specs in this repo yet; this is the first capability defined._

## Impact

- **New dependencies:** `@tanstack/react-query`, `@tanstack/react-form`, `zod`, shadcn/ui (+ its
  peer deps, e.g. `@radix-ui/*` primitives as needed by the components used).
- **New files:** `src/lib/api-client.ts`, `src/components/ui/*` (shadcn init), `src/modules/auth/**`,
  `src/app/auth/{login,register,forgot-password,reset-password}/page.tsx` (+ shared route-group
  layout).
- **Backend endpoints consumed:** `POST /api/users/register`, `POST /api/auth/login`, and the
  forgot/reset-password endpoints from the backend's auth module (verify exact paths against the
  backend README when implementing — not yet mapped in `ARCHITECTURE.md`).
- **No breaking changes** — purely additive; no existing routes or modules touched.
