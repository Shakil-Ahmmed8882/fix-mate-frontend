# FixMate — Frontend 🔧

**A home-services marketplace frontend.** Customers browse services (plumbing, electrical,
cleaning, painting, …), book trusted technicians, pay securely via Stripe, and leave reviews.
Technicians manage their profile, availability, and incoming jobs. Admins moderate users and
service categories.

This is the **frontend** for FixMate — originally built as the "FixItNow" backend assignment,
renamed and extended as a personal project beyond the assignment's minimum scope. It consumes
the already-built FixMate backend API (separate repo).

> Full product context (why this exists, user journeys, booking status model) lives in
> [`src/docs/BRD.md`](./src/docs/BRD.md). Technical details (routes ↔ API mapping, data layer,
> current build state) live in [`src/docs/ARCHITECTURE.md`](./src/docs/ARCHITECTURE.md).
> Coding rules for this repo are in [`CLAUDE.md`](./CLAUDE.md).

---

## Roles

| Role | What they do |
|---|---|
| **Customer** | Browse services/technicians, book a time slot, pay after acceptance, track status, cancel if eligible, leave a review |
| **Technician** | Build profile (skills/experience), set availability, list services, manage incoming bookings through their lifecycle |
| **Admin** | View/ban users, view all bookings, manage service categories |

Role is chosen at registration (`CUSTOMER` or `TECHNICIAN`); `ADMIN` is seeded on the backend
only — never self-registerable.

## Tech Stack

- **Framework:** Next.js (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 (CSS-first, no `tailwind.config.ts`)
- **UI:** shadcn/ui (planned) + a custom `src/design-system/` (buttons, calendar, time picker,
  dropdown, tabs, toast, multipage modal, infinite-scroll pagination, avatars, skeletons, and more)
- **Server state:** `@tanstack/react-query` (planned) · **Forms:** `@tanstack/react-form` + Zod (planned)
- **Package manager:** pnpm

See [`src/docs/ARCHITECTURE.md`](./src/docs/ARCHITECTURE.md) §2–3 for exactly what's installed
vs. planned, and the current build state.

## Getting Started

```bash
# Install
pnpm install

# Configure — point at your FixMate backend
cp .env.example .env.local   # set NEXT_PUBLIC_API_BASE_URL to your backend URL

# Run
pnpm dev          # http://localhost:3000
```

Other commands: `pnpm build` · `pnpm lint`

This frontend expects a running FixMate backend (local or the live deployment) — see the backend
repo for setup. Nothing in this repo talks to a database directly; everything goes through the
backend's REST API.

## Project Structure

```
fix-mate-frontend/
├── src/
│   ├── app/                 # Next.js App Router — routes only, thin (see CLAUDE.md §5)
│   ├── design-system/       # global reusable UI primitives (see CLAUDE.md §9)
│   ├── modules/             # feature code, one folder per domain (see CLAUDE.md §4)
│   ├── lib/                 # shared utilities, API client
│   └── docs/                # BRD.md, ARCHITECTURE.md — project documentation (this stays growing)
├── CLAUDE.md                 # coding rules & architecture conventions for this repo
└── README.md                 # you are here
```

## Documentation

- [`src/docs/BRD.md`](./src/docs/BRD.md) — business requirements: problem statement, goals,
  actors, user journeys, booking status model, success criteria, open questions.
- [`src/docs/ARCHITECTURE.md`](./src/docs/ARCHITECTURE.md) — technical SRS: route map ↔ backend
  endpoint mapping, auth & route protection, data layer mapping, payment flow, current build
  state, open technical decisions.

Both are living documents — update them in the same PR as any scope or architecture change.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- FixMate backend — see the backend repository's README for API reference, database schema, and
  flow diagrams (booking state machine, Stripe payment flow).
