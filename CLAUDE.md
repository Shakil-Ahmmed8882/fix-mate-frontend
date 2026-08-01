# CLAUDE.md — FixMate Frontend

> Frontend for **FixMate**, a home-services marketplace (originally the "FixItNow" backend
> assignment, renamed and extended as a personal project). See `src/docs/BRD.md` (product) and
> `src/docs/ARCHITECTURE.md` (routes, API, data layer, build state). Examples below use a
> generic `Order` domain — apply the same shape to `Booking`/`Service`/`Technician`.

## 1. Must-Follow Rules

1. No narration, no explanation unless asked — just do it. Be concise.
2. No comments in code unless asked. Don't read files not needed for the task.
3. Read before writing — never modify a file you haven't read.
4. No new libraries — use only what's in `package.json`.
5. Never break existing functionality when adding features.
6. When editing, show only changed lines with line numbers — never rewrite whole files.
7. "think hard" only for architecture decisions, never for bug fixes or small tasks.

## 2. Project Scope

**FixMate** — home-services marketplace; customers book technicians (plumbing, electrical,
cleaning, painting, …), pay via Stripe, leave reviews. Roles: `CUSTOMER`, `TECHNICIAN`, `ADMIN`
(seeded only). Flow: browse → book a slot → accept/decline → pay (Stripe) → `IN_PROGRESS` →
`COMPLETED` → review. Admin moderates users/categories. Details: `src/docs/BRD.md`,
`src/docs/ARCHITECTURE.md`.

## 3. Tech Stack

- **Framework** Next.js (App Router) · React 19 · TypeScript strict
- **Styling** Tailwind CSS v4 (CSS-first, no `tailwind.config.ts`)
- **UI** shadcn/ui (`components/ui`, never edit) + `design-system/` (§9)
- **Server state** `@tanstack/react-query` v5 · **Forms** `@tanstack/react-form` + Zod
- **Icons** Lucide (generic) + custom SVG (domain) · **Package** pnpm

Commands: `pnpm dev` · `pnpm build` · `pnpm lint` · `pnpm type-check`

## 4. Folder Structure

```text
src/
├── app/(protected)/...                ← routes only, thin (no i18n — single-locale app)
├── design-system/                    ← global reusable UI (§9)
└── modules/<domain>/<sub-domain>/<feature>/
    ├── home/                         ← one page
    │   ├── <Feature>HomeLayout.tsx   ← composition root
    │   ├── sections/                 ← page regions
    │   ├── components/               ← presentational
    │   ├── provider/                 ← UI state only
    │   ├── services/queries/         ← exactly 2 files, never a hooks/ folder (§7)
    │   │   ├── <domain>.service.ts        ← "use server" pure functions
    │   │   └── <domain>.service.hooks.ts  ← "use client" react-query hooks
    │   ├── services/mutations/       ← same 2-file split
    │   └── assets/                   ← page-specific icons/images/gif
    ├── <detail-page>/                ← same shape
    └── shared/{types,util,icon}/     ← only if genuinely shared across sibling pages
```

**Folder naming:** always **singular** — `icon/` not `icons/`, `layout/` not `layouts/`,
`util/` not `utils/`, `variation/` not `variations/`. One concept = one folder; never let `date/`
and `date-time/` coexist. Page-specific icons/images/gif → that page's `assets/`; global → `icon/`.

**Where does it go?** The tree answers most cases; the rest:
```text
Tightly coupled to one section?     → keep inside that section file, don't extract
Server data?                        → React Query cache, never Context
Globally reusable UI?               → src/design-system/
Generic UI primitive?               → src/components/ui/ (shadcn, never edit)
Generic icon (search/edit/close)?   → Lucide
Custom domain icon?                 → src/design-system/icon/
```

## 5. Route Layer — keep thin

Routes import a layout, pass params, render. No logic, API calls, or large JSX.

```tsx
// ✅ CORRECT — list page, and detail page passing only the ID
export default function OrderListPage() {
  return <OrderListLayout />;
}
export default function OrderDetailsPage({ params }: { params: { order_id: string } }) {
  return <OrderDetailsLayout orderId={params.order_id} />;
}

// ❌ INCORRECT — API calls, state, and 200 lines of JSX inlined in the route
export default async function Page() {
  const data = await fetch("/api/orders");
  const [tab, setTab] = useState("all");
  return <div>{/* ... */}</div>;
}
```

## 6. Coding Style

### 6.1 Avoid deeply nested conditionals — use early returns

```ts
// ❌ INCORRECT — nested pyramid
function getStatus(order) {
  if (order) {
    if (order.isActive) {
      if (order.items.length > 0) return "processing";
      else return "waiting";
    } else return "closed";
  } else return "unknown";
}

// ✅ CORRECT — early returns, most exceptional case first
function getStatus(order) {
  if (!order) return "unknown";
  if (!order.isActive) return "closed";
  const hasItems = order.items.length > 0;
  return hasItems ? "processing" : "waiting";
}
```

**Tips for flattening nested code:**
- Use early returns to exit as soon as possible.
- Extract complex conditions into well-named boolean variables (`hasItems`, `isExpired`).
- Extract nested logic into separate well-named functions.
- Check the most specific/exceptional cases first and return early.

### 6.2 No ternaries in JSX — use `ShowIf`

```tsx
// ❌ INCORRECT
{isLoading ? <Skeleton /> : error ? <Error /> : data?.length ? <List /> : <Empty />}

// ✅ CORRECT
<ShowIf condition={isPaginationLoading}>{skeleton}</ShowIf>
```

### 6.3 Other rules

- No `any`. `interface` for shapes, `type` for unions. Named exports (except `app/` route files).
- `'use client'` only at the lowest component that truly needs it.
- Tailwind v4: semantic tokens (`text-dark`, `bg-card`), `bg-primary/10` not `bg-opacity-*`,
  `size-10` not `w-10 h-10`, conditionals via `cn()` never template literals.
- `globals.css` in labeled blocks: `@theme` tokens → base resets → utilities → keyframes. Colors as
  CSS vars behind semantic tokens; never raw hex in components.
- Use `BaseImage` not `<img>`; `next/link` not `<a>`.
- Extract JSX when a block exceeds ~3–5 meaningful lines **and** has a distinct responsibility —
  heuristic, not mechanical. Don't fragment one section across five files.

### 6.4 Divider comments above every component/function/hook in a multi-export file

When a file exports more than one component, function, or hook (e.g. a consolidated
`auth.service.ts` / `auth.service.hooks.ts` covering several flows), separate each with a
full-width `=` banner naming it in caps plus a 3–5 word description — makes each export scannable
at a glance when scrolling quickly:

```ts
// ============================================================
// LOGIN: exchanges email/password for an access + refresh token pair
// ============================================================
export async function login(payload: LoginPayload) { ... }

// ============================================================
// REGISTER: creates a CUSTOMER or TECHNICIAN account, no tokens returned
// ============================================================
export async function register(payload: RegisterPayload) { ... }
```

Single-export files don't need this — it's for scanning multiple exports in one file, not a
blanket file-header comment.

## 7. Data Layer

Flow: `Component → React Query hook → service → API client → backend`. Components **never** call
`fetch`/`axios` directly.

**Exactly two files per service folder.** `queries/` and `mutations/` each hold the same pair —
never a nested `hooks/` folder; more files makes debugging harder.

```text
file 1: <domain>.service.ts        "use server" — pure functions
file 2: <domain>.service.hooks.ts  hooks calling those pure functions
```

File 1 is pure transport: ready arguments in, API call, return. No payload shaping, no cache
logic, no react-query import.

```ts
// services/mutations/order.service.ts        → "use server"
export async function acceptOrder(payload: AcceptOrderPayload) { return api.post(...); }
export async function rejectOrder(payload: RejectOrderPayload) { return api.post(...); }
```

### Always prepare the payload in the hooks file

Shape the payload **in file 2, before the react-query client is called** — never inside the pure
function, never in the component.

```ts
// services/mutations/order.service.hooks.ts  → "use client"
export function useAcceptOrderMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    // ✅ CORRECT — payload built here, from raw form input
    mutationFn: (input: AcceptOrderInput) =>
      acceptOrder({
        order_id: input.orderId,
        item_id: input.itemId,
        amount: Number(input.amount),
        accepted_at: new Date().toISOString(),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.ORDER_LIST] });
    },
  });
}
```

In the component: `mutate({ orderId: order.id, itemId, amount })` — raw intent only. Never
`mutate({ order_id: ..., accepted_at: ... })`; that shaping belongs in the hook.

Queries follow the same split — params normalized in the hook, not the component:

```ts
// services/queries/order.service.hooks.ts   → "use client"
export function useOrderList(filters: OrderFilters) {
  const params = { status: filters.status ?? "all", page: filters.page ?? 1 };
  return useQuery({ queryKey: [API_KEYS.ORDER_LIST, params], queryFn: () => getOrderList(params) });
}
```

Mutation hooks own cache sync — invalidate affected queries on success. Never trust a POST response
for cache; refetch. Always handle `query.error` and render it inline.

**Cache keys** — centralized, never hardcoded:
`[API_KEYS.ORDER_LIST]` · `[API_KEYS.ORDER, orderId]` · `[API_KEYS.ORDER_LIST, { status, page }]`

## 8. State — cache vs Context: **always pass the ID**

**Server state → React Query cache. UI state → Context. Never blur the two.** Copying an API
response into Context creates a second source of truth — the cache is the only one.

Context carries **IDs, not entities**. A child reads the entity from cache using the ID:

```tsx
// ❌ INCORRECT — server entities in Context
type Ctx = { orders: Order[]; users: User[] };

// ✅ CORRECT — ID in Context, entity from cache
type Ctx = { selectedOrderId: string; setSelectedOrderId: (id: string) => void };
function OrderPanel() {
  const orderId = useOrderSelector((s) => s.selectedOrderId);
  const { data: order } = useOrderById(orderId);      // deduped by query key
}
```

Context is for: selected tab, filter state, modal state, multi-step flow, selected IDs. Keep
providers small — `makeSelectorContext` factory + a `use<Feature>ContextHelper` hook that owns all
logic; the provider only forwards `value`.

## 9. Design System (`src/design-system/`)

```text
design-system/
├── pagination/infinite-scroll/{provider,ui}   ← §10
├── shared-context/{makeSelectorContext,useContextSelector}
├── guard/ShowIf.tsx · placeholder/{no-result-found-wrapper,skeleton}
├── layout/wrapper/{CustomSuspense,error}      ← singular "layout"
├── hook/{useDebounce,useIsMounted,useScrollDirection}
├── image/{BaseImage, variation/avatar/{BaseAvatar,GroupAvatar,ActiveInactiveAvatar}}
├── button/{BaseButton, variation/ResetButton} · typography/{Heading, variation}
├── date-and-time/{calendar,time-picker,date-filter,date-range-filter,util}
├── dropdown/ · modal/multipage-modal/ · overlay/drawer/ · chart/ · tabs/
└── icon/                                      ← global custom SVG
```

Before building any primitive: does it exist here? Can it be extended? Is it truly global, or
feature-specific (which never belongs here)? Variations compose the base — `BaseImage` →
`BaseAvatar` → `GroupAvatar`. Multi-step modals use `MultipageModal`, never hand-rolled.

## 10. Pagination — canonical list-page JSX

Infinite scroll is the default. Compose the wrappers in this exact order:

```tsx
export function OrderListLayout() {
  const query = useOrderList();                                      // useInfiniteQuery
  const orders = query.data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <SectionErrorBoundary sectionName="Order List">        {/* crash isolation */}
      <OrderListHeader total={query.data?.pages[0]?.total} />

      <CustomSuspense isLoading={query.isPending} fallback={<OrderGridSkeleton />}>
        <NoResultFoundWrapper data={orders} title="No orders found">
          <InfiniteScrollProvider query={query}>
            <InfiniteScrollRenderer paginationSkeleton={<OrderGridSkeleton length={3} />}>
              <OrderGrid orders={orders} />
            </InfiniteScrollRenderer>
          </InfiniteScrollProvider>
        </NoResultFoundWrapper>
      </CustomSuspense>
    </SectionErrorBoundary>
  );
}
```

Order: **error boundary → initial-load suspense → empty state → infinite scroll → grid**.

**Why:** `SectionErrorBoundary` keeps a failing server-data section from taking the whole route
down — use it instead of a bare React Suspense boundary, since `CustomSuspense` already owns the
loading phase via `query.isPending`. Pass the **whole query object** to `InfiniteScrollProvider`;
the renderer reads `isFetchingNextPage` from context and observes a sentinel div to fetch the next
page — no per-prop destructuring across layers.

## 11. Painpoint Checklist (verify before finishing)

1. API calls isolated from components — no `fetch` in JSX? Payload shaped in the hook?
2. Server state only in cache; Context carries IDs, not entities?
3. JSX composable — layout readable as a table of contents, no ternary pyramids?
4. Pagination uses the §10 wrapper order; loading / error / empty / success all handled?
5. Design-system primitives reused, not duplicated?
6. Folder names singular; page assets in `assets/`?
7. Names consistent (`<Feature>HomeLayout`, `get<Thing>`, `use<Thing>`, `use<Action>Mutation`)?
8. Each `services/queries|mutations/` folder has exactly 2 files — no nested `hooks/`?

## 12. Maintenance

- **Monthly:** review and update this file. **Architectural change:** update it (and
  `src/docs/ARCHITECTURE.md` if routes/API mapping/data layer shift) in the same PR.
- **Claude made a mistake:** add the correction here so it isn't repeated.
- `/init` regenerates from a codebase scan. Precedence: `.claude/CLAUDE.md` (global) →
  `CLAUDE.md` (project) → `CLAUDE.local.md` (personal, gitignored).
- Deep detail → `src/docs/*.md` (BRD, architecture). Keep this file ≤300 lines.
