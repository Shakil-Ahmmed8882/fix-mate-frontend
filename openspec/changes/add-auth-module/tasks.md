## 1. Dependencies & Tooling

- [ ] 1.1 Install `@tanstack/react-query`, `@tanstack/react-form`, `zod` (pnpm)
- [ ] 1.2 Initialize shadcn/ui (`src/components/ui`); reconcile its CSS vars into `globals.css`'s
      existing labeled `@theme` blocks per `CLAUDE.md` §6.3 — do not let init overwrite the file
- [ ] 1.3 Add shadcn primitives needed by forms: `input`, `label`, `radio-group`, `form` (or the
      minimal set react-form needs), `button` only if `design-system/button` doesn't already cover
      the required variants
- [ ] 1.4 Add a React Query `QueryClientProvider` to the app root (`src/app/layout.tsx` or a thin
      client-only providers wrapper), dark theme active by default

## 2. Shared Infrastructure

- [ ] 2.1 Create `src/lib/api-client.ts` — thin fetch wrapper: base URL from env, injects
      `Authorization: Bearer` when a token is present, normalizes the `{ success, message,
      errorDetails }` response/error shape
- [ ] 2.2 Create `src/modules/auth/shared/config/auth-endpoints.ts` — single source of truth for
      the four endpoint paths (login, register, forgot-password, reset-password); confirm exact
      forgot/reset paths against the backend README, adjust here only
- [ ] 2.3 Create `src/modules/auth/shared/types/auth.types.ts` — shared request/response
      interfaces (LoginPayload, RegisterPayload, ForgotPasswordPayload, ResetPasswordPayload, etc.)
- [ ] 2.4 Create `src/modules/auth/shared/util/auth.schema.ts` — reusable Zod schemas (email,
      password strength) composed into each flow's form schema
- [ ] 2.5 Build the shared dark-theme visual shell (e.g.
      `src/modules/auth/shared/layout/AuthShell.tsx`) — consistent background/container/branding
      slot used by all four pages
- [ ] 2.6 Define `API_KEYS` entries for auth in one place (per `CLAUDE.md` §7 cache-key rule),
      scoped to what this module actually needs (likely none for cache reads — mutations only, but
      keep the constant file for consistency with future modules)

## 3. Login Flow

- [ ] 3.1 `modules/auth/login/services/mutations/auth.service.ts` — pure `login()` transport
      function ("use server")
- [ ] 3.2 `modules/auth/login/services/mutations/auth.service.hooks.ts` — `useLoginMutation()`,
      payload shaped here from raw form input, "use client"
- [ ] 3.3 `modules/auth/login/components/LoginForm.tsx` — react-form + Zod, email/password fields,
      inline field errors, disabled/loading submit state
- [ ] 3.4 `modules/auth/login/LoginHomeLayout.tsx` — composition root wiring `AuthShell` +
      `LoginForm`, renders server/network error inline
- [ ] 3.5 Wire success path: on `onSuccess`, surface returned session data to the host app
      (callback prop or a documented return contract — no app-wide state written here per
      proposal's non-goals)

## 4. Registration Flow

- [ ] 4.1 `modules/auth/register/services/mutations/auth.service.ts` — pure `register()` transport
      function
- [ ] 4.2 `modules/auth/register/services/mutations/auth.service.hooks.ts` — `useRegisterMutation()`,
      payload shaping (trims/normalizes raw form input into the API payload) here
- [ ] 4.3 `modules/auth/register/components/RoleSelect.tsx` — segmented control (shadcn
      `radio-group` styled), `CUSTOMER` / `TECHNICIAN` only, required
- [ ] 4.4 `modules/auth/register/components/RegisterForm.tsx` — name/email/password/confirm-password
      + `RoleSelect`, Zod schema incl. password-match refinement, inline errors
- [ ] 4.5 `modules/auth/register/RegisterHomeLayout.tsx` — composition root; success state directs
      user toward login

## 5. Forgot Password Flow

- [ ] 5.1 `modules/auth/forgot-password/services/mutations/auth.service.ts` — pure
      `requestPasswordReset()` transport function
- [ ] 5.2 `modules/auth/forgot-password/services/mutations/auth.service.hooks.ts` —
      `useForgotPasswordMutation()`
- [ ] 5.3 `modules/auth/forgot-password/components/ForgotPasswordForm.tsx` — single email field,
      Zod email validation
- [ ] 5.4 `modules/auth/forgot-password/ForgotPasswordHomeLayout.tsx` — composition root; renders
      the same "check your email" confirmation state regardless of whether the email exists
      (per spec, avoid leaking account existence)

## 6. Reset Password Flow

- [ ] 6.1 `modules/auth/reset-password/services/mutations/auth.service.ts` — pure
      `resetPassword()` transport function
- [ ] 6.2 `modules/auth/reset-password/services/mutations/auth.service.hooks.ts` —
      `useResetPasswordMutation()`, token + new password shaped into payload here
- [ ] 6.3 `modules/auth/reset-password/components/ResetPasswordForm.tsx` — new password + confirm,
      reuses password-strength schema from `shared/util/auth.schema.ts`
- [ ] 6.4 `modules/auth/reset-password/ResetPasswordHomeLayout.tsx` — reads `token` from
      `useSearchParams` before mounting the form; renders an explicit invalid-link error state if
      the token is missing, with a link back to forgot-password
- [ ] 6.5 On successful reset, show confirmation state directing the user to log in

## 7. Route Wiring

- [ ] 7.1 Create `src/app/auth/(shared layout group)` or per-page thin routes:
      `src/app/auth/login/page.tsx`, `register/page.tsx`, `forgot-password/page.tsx`,
      `reset-password/page.tsx` — each imports its `<Flow>HomeLayout` only, no logic
- [ ] 7.2 If using a route group layout for the shared shell, confirm it doesn't duplicate what
      `AuthShell` already renders (pick one place for the shared chrome, not both)

## 8. Polish & Verification

- [ ] 8.1 Confirm dark theme renders correctly across all four pages using existing `globals.css`
      token blocks (no raw hex in components, per `CLAUDE.md` §6.3)
- [ ] 8.2 Confirm loading states (submit-disabled + spinner/label change) on all four forms
- [ ] 8.3 Confirm inline error rendering for both validation errors and backend/network errors on
      all four forms
- [ ] 8.4 Grep the module for imports from any sibling feature module (there should be none outside
      `modules/auth`) to verify the portability requirement
- [ ] 8.5 Run `pnpm lint` and `pnpm type-check`; fix any issues
- [ ] 8.6 Manually walk all four flows in the browser (`pnpm dev`): login success/failure, register
      success/duplicate-email/role-required, forgot-password confirmation, reset-password
      missing-token/expired-token/success
- [ ] 8.7 Update `src/docs/ARCHITECTURE.md` §4 route map and §9 open technical decisions to reflect
      the now-initialized shadcn/ui, added dependencies, and live auth routes
