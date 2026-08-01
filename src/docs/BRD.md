# FixMate Frontend — Business Requirements Document (BRD)

> Living document. Update in the same PR as any scope change. See also
> [ARCHITECTURE.md](./ARCHITECTURE.md) for the technical SRS-style companion.

## 1. Background

FixMate started as **"FixItNow,"** a backend assignment for a home-services marketplace
(plumbing, electrical, cleaning, painting, …). The backend is complete and deployed
(see `docs/backend/` or the backend repo). This repository is the **frontend**, and the
project has been renamed **FixMate** and extended as a personal project beyond the original
assignment scope — meaning the UI, features, and polish are free to exceed the assignment's
minimum requirements.

This document is the durable "why" — read it first if you're picking this project back up
after months away.

## 2. Problem Statement

Finding a reliable plumber, electrician, or cleaner today usually means asking around, calling
a few numbers, and hoping someone shows up and charges fairly — with no shared record of who did
the work, whether payment happened first, or whether the job was actually completed to
satisfaction.

FixMate solves this by putting three actors — **customer, technician, admin** — on one platform
with a single, server-enforced source of truth for every booking's lifecycle: request → accept →
pay → work → complete → review.

## 3. Goals

- Give customers a fast, trustworthy way to browse services/technicians and book a job, with
  clear status at every stage.
- Give technicians a dashboard to manage their profile, availability, service listings, and
  incoming bookings without friction.
- Give admins the tools to keep the platform trustworthy (user moderation, category
  management, platform-wide visibility).
- Ship a frontend that is a genuine showcase piece — production-grade UI/UX, not just an
  assignment checkbox.

## 4. Non-Goals

- Re-implementing or modifying backend business logic. The frontend is a consumer of the
  existing FixMate API; the booking state machine, payment verification, and auth rules are
  enforced server-side and are not re-derived here.
- Supporting payment providers beyond what the backend exposes (currently Stripe).
- Native mobile apps. This is a responsive web app only.

## 5. Actors & Roles

Role is chosen at registration (`CUSTOMER` or `TECHNICIAN`); `ADMIN` is never self-registerable.

| Role | Who | Primary jobs-to-be-done |
|---|---|---|
| **Customer** | Person who needs a job done | Browse services/technicians, book a slot, pay once accepted, track status, cancel if eligible, review after completion |
| **Technician** | Service provider | Build profile (skills/experience), set availability, list services, manage incoming bookings through their lifecycle |
| **Admin** | Platform moderator | View/ban users, view all bookings, manage service categories |

## 6. Core User Journeys

### Customer
Register/Login → Browse services → View technician profile → Select service + time slot →
Submit booking → Wait for technician acceptance → Pay via Stripe → Track status → Leave a
review once `COMPLETED`. Can cancel any time before `IN_PROGRESS`.

### Technician
Register/Login → Set up profile (skills, experience) → Set availability slots → Create service
listings → View incoming booking requests → Accept/Decline → (customer pays) → Mark
`IN_PROGRESS` → Mark `COMPLETED`.

### Admin
Login → View all users → Ban/unban as needed → View all bookings platform-wide → Manage service
categories (view/create).

## 7. Booking Status Model (UI contract)

The backend enforces the transitions; the frontend only ever *reflects* status via badges and
conditionally shows the one action valid for that status + role.

| Status | Badge color | Who sees what action |
|---|---|---|
| `REQUESTED` | Yellow/Orange | Technician: Accept / Decline |
| `ACCEPTED` | Blue | Customer: Pay Now |
| `DECLINED` | Red | — (terminal) |
| `PAID` | Purple | Technician: Start Job |
| `IN_PROGRESS` | Green | Technician: Complete Job. Customer cannot cancel. |
| `COMPLETED` | Gray | Customer: Leave Review |
| `CANCELLED` | Dark Red | — (terminal) |

Full state machine lives in the backend README; treat it as authoritative and never let the UI
invent a transition.

## 8. Success Criteria

- A first-time visitor can go from landing page to a submitted booking without confusion about
  what happens next.
- Every booking status change is reflected in the UI via cache invalidation (React Query), not
  a manual refresh.
- Technician and admin dashboards make the *next action* obvious — no digging through tabs.
- The app looks and feels like a real product, not a bootcamp assignment.

## 9. Open Questions / Future Extensions

- Notification system (email/SMS) for booking status changes — not in backend scope yet.
- Multi-technician bidding on a single request — explicitly out of scope for v1.
- SSLCommerz as a secondary payment provider — mentioned in the original assignment brief but
  the backend currently only implements Stripe.

## 10. Change Log

- 2026-07-31 — Initial BRD written; project renamed FixItNow → FixMate; frontend build started
  against the completed FixMate backend.
