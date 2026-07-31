## Context

Greenfield: no `src/modules/` exist yet, no data-layer libs installed, no `src/components/ui/`
(shadcn not initialized), no `src/lib/api-client.ts`. `CLAUDE.md` §7 mandates the
`service.ts` (pure "use server" transport) / `service.hooks.ts` ("use client" react-query,
payload-shaping) split, exactly two files per `queries/`/`mutations/` folder. `CLAUDE.md` §4
mandates singular folder names and the `home/`-style per-page structure. See proposal.md - Why /
Impact for motivation and dependency list.

## Goals / Non-Goals

**Goals:**
- Stand up the data-layer stack (react-query, react-form, zod, shadcn/ui) exactly once, in a way
  every future module reuses.
- Produce a `modules/auth/` folder that is portable by construction: copy the folder + install its
  peer deps into another Next.js 15+/Tailwind v4/shadcn project, point one config value at the new
  API base URL, and it works.
- Hit BRD §8's bar: "looks and feels like a real product" — dark theme, restrained premium visual
  language, not a bootcamp form.

**Non-Goals:**
- Global session/auth-state management (deciding "who is logged in" app-wide) — out of scope per
  proposal.md.
- Middleware-based route protection — out of scope per proposal.md.
- A fully backend-agnostic adapter layer (interface-based API abstraction) — rejected as
  over-engineering for a single-consumer repo; portability is achieved via config, not indirection
  (see Decisions).

## Decisions

**1. Portability mechanism: config values, not an adapter interface.**
Rather than abstracting the API contract behind a pluggable interface (considered, per the
"fully generic package" option), the module hardcodes its four endpoint calls in
`services/*/auth.service.ts` but centralizes the base URL and every path string in one
`modules/auth/shared/config/auth-endpoints.ts`. Reusing the module elsewhere means editing that one
file plus `NEXT_PUBLIC_API_BASE_URL`. This matches CLAUDE.md's "no premature abstraction" rule and
keeps the module readable; a true adapter layer would add a seam this project has no second
consumer to justify yet.

**2. Module structure follows CLAUDE.md §4 per auth screen, not one flat folder.**
Each of the four flows (login, register, forgot-password, reset-password) gets its own
`modules/auth/<flow>/` following the `home/`-page shape (`components/`, `provider/` only where
local UI state exists, `services/{queries,mutations}/`), plus a `modules/auth/shared/` for the
visual shell, Zod schemas reused across flows (e.g. password rules), and the endpoint config.
Alternative considered: one monolithic `modules/auth/` with all four forms inline — rejected, it
violates the "singular concept, own folder" convention and would make the module harder to
partially reuse (e.g. a host project that only wants login + register).

**3. shadcn/ui init is additive, design-system stays the base layer.**
Per CLAUDE.md §9, existing `design-system/` primitives (e.g. `BaseButton`, `Heading`, `ShowIf`,
toast) are reused where they already fit; shadcn is initialized only for primitives that don't
exist yet and that forms specifically need (`input`, `label`, `checkbox`/`radio-group` for role
select). This avoids two competing button/typography systems.

**4. Registration role selection uses a segmented control, not a dropdown.**
A two-option visual toggle (`CUSTOMER` / `TECHNICIAN`) is more discoverable and on-brand for a
premium feel than a `<select>`; built on shadcn `radio-group` styled as a segmented control, not a
new design-system primitive (feature-specific, per CLAUDE.md §4 "where does it go" table).

**5. Password reset token comes from the URL search param, validated before render.**
`reset-password` page reads `token` from `useSearchParams`; the layout checks presence before
mounting the form (per spec's "missing token" scenario) rather than letting the form mount and
fail on submit — cheaper UX, no wasted network round-trip.

**6. React Query mutations own success/redirect side effects; components stay declarative.**
Per CLAUDE.md §7, `onSuccess` in each mutation hook triggers the next step (e.g. redirect to
login after register, show confirmation state after forgot-password) rather than the page
component orchestrating it — consistent with "mutation hooks own cache sync."

## Risks / Trade-offs

- **[Risk]** Backend's exact forgot/reset-password endpoint paths aren't yet documented in this
  repo's `ARCHITECTURE.md`. → **Mitigation**: centralize paths in `auth-endpoints.ts` (Decision 1)
  so confirming/correcting them against the backend README during implementation is a one-file
  edit, not a hunt-and-replace.
- **[Risk]** Installing shadcn/ui for the first time can pull in a themeing approach (CSS vars)
  that collides with the existing `globals.css` `@theme` token blocks. → **Mitigation**: run
  shadcn init in a dry-run/inspect step first, merge its CSS vars into the existing labeled
  `globals.css` blocks per CLAUDE.md §6.3 rather than letting the CLI overwrite the file.
- **[Risk]** "Portable module" is easy to claim and easy to violate accidentally (one stray import
  from `lib/` app-specific config, one hardcoded color not from the token system). → **Mitigation**:
  the spec's "Portability across host projects" requirement is directly checkable (grep for
  cross-module imports) — verify it explicitly before calling the change done.

## Open Questions

- Exact backend paths/payload shape for forgot-password and reset-password endpoints — confirm
  against the backend README at implementation time; does not change this module's structure or
  the task breakdown, only the literal strings in `auth-endpoints.ts`.
