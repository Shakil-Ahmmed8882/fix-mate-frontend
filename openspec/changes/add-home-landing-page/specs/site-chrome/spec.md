## Purpose

Provides the persistent navbar and footer shell that surrounds every FixMate page, giving visitors
consistent, always-available navigation and orientation regardless of which page they're on.

## ADDED Requirements

### Requirement: Persistent navbar
Every page SHALL render a navbar containing the FixMate logo/brand, primary navigation links, and
theme toggle.

#### Scenario: Visitor loads any page
- **WHEN** a visitor loads any route in the app
- **THEN** the navbar is rendered at the top with the brand mark, navigation links, and the theme
  toggle visible

### Requirement: Relevant navigation links
The navbar SHALL surface links relevant to an unauthenticated visitor: browsing services, how it
works, becoming a technician, and authentication entry points (login/register).

#### Scenario: Visitor looks for how to sign up
- **WHEN** a visitor inspects the navbar
- **THEN** links for at least "Services", "Login", and "Register" (or equivalent CTA) are present
  and each navigates to its corresponding route

### Requirement: Mobile navigation
On narrow viewports, the navbar SHALL collapse primary links into an accessible mobile menu
(e.g. drawer) triggered by a visible menu control.

#### Scenario: Visitor on a mobile device opens navigation
- **WHEN** a visitor at a mobile viewport width activates the menu control
- **THEN** a mobile navigation surface opens showing the same links available on desktop, and can
  be dismissed

### Requirement: Active route indication
The navbar SHALL visually indicate which top-level section the visitor is currently viewing, when
that section has a corresponding nav link.

#### Scenario: Visitor is on the services route
- **WHEN** a visitor is on the `/services` route and the navbar has a "Services" link
- **THEN** the "Services" nav link is visually marked as active

### Requirement: Persistent footer
Every page SHALL render a footer containing grouped navigation links, relevant legal/social links,
and a copyright line.

#### Scenario: Visitor scrolls to the bottom of any page
- **WHEN** a visitor reaches the bottom of any route's content
- **THEN** the footer renders with grouped links and a copyright notice containing the current
  year and "FixMate"

### Requirement: Chrome reused across routes
The navbar and footer SHALL be composed once at the root layout so any new route automatically
inherits them without per-page wiring.

#### Scenario: A new route is added later
- **WHEN** a new page is added under `src/app/`
- **THEN** that page renders with the same navbar and footer without importing them itself
