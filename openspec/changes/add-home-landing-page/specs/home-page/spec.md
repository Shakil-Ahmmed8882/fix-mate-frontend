## Purpose

Gives first-time visitors a fast, trustworthy introduction to FixMate — what it does, why it's
different, and a clear path into browsing services or registering — as the entry point for every
customer and technician journey described in the BRD.

## ADDED Requirements

### Requirement: Hero section
The home page SHALL present a hero section as the first viewport content, communicating what
FixMate is and offering a primary call-to-action.

#### Scenario: First-time visitor lands on home page
- **WHEN** a visitor navigates to `/`
- **THEN** the hero section renders a headline, supporting copy, and at least one primary CTA
  (e.g. "Browse Services") without requiring the visitor to scroll

#### Scenario: Hero CTA navigates to services
- **WHEN** the visitor activates the hero's primary CTA
- **THEN** the app navigates toward the services browsing experience

### Requirement: Value props section
The home page SHALL present a short row of platform trust signals (e.g. vetted technicians,
pay-after-acceptance, every job on record) directly below the hero, distinct from the services
overview.

#### Scenario: Visitor wants a quick reason to trust the platform
- **WHEN** a visitor scrolls just past the hero
- **THEN** a row of 3 value props renders, each with an icon and a short label

### Requirement: Services overview section
The home page SHALL display an overview of service categories (plumbing, electrical, cleaning,
painting, etc.) so visitors immediately see the scope of what can be booked.

#### Scenario: Visitor scans available categories
- **WHEN** a visitor scrolls to the services overview section
- **THEN** the section lists representative service categories, each with a label and icon

### Requirement: How-it-works section
The home page SHALL explain the booking flow (browse → book → pay → track → review) as a short,
sequential set of steps, so a first-time visitor understands what happens after they book.

#### Scenario: Visitor reviews the process before committing
- **WHEN** a visitor scrolls to the how-it-works section
- **THEN** the section renders the booking steps in order, each with a short description

### Requirement: Trust / social proof section
The home page SHALL include a section conveying platform trustworthiness (e.g. review highlights,
guarantees, or platform stats) without fabricating unverifiable real-world claims.

#### Scenario: Visitor looks for reasons to trust the platform
- **WHEN** a visitor scrolls to the trust section
- **THEN** the section renders trust-oriented content that is clearly illustrative/sample data
  where no real data source exists yet

### Requirement: Final call-to-action section
The home page SHALL end with a final call-to-action section offering the visitor a clear next
step (register as customer or technician).

#### Scenario: Visitor reaches end of page without converting earlier
- **WHEN** a visitor scrolls to the bottom of the home page content, above the footer
- **THEN** a final CTA section is shown with at least one action leading to registration

### Requirement: Responsive layout
All home page sections SHALL render correctly across mobile, tablet, and desktop viewport widths.

#### Scenario: Visitor on a mobile device
- **WHEN** the home page is viewed at a mobile viewport width
- **THEN** every section reflows to a single-column, touch-friendly layout with no horizontal
  overflow

### Requirement: Module isolation
The home page SHALL be implemented as a self-contained feature module so it can be composed,
relocated, or reused without depending on other feature modules' internals.

#### Scenario: Another route needs the same sections
- **WHEN** a future page wants to reuse a home-page section (e.g. how-it-works) in a different
  context
- **THEN** that section can be imported from the home module's `sections/` or `components/`
  without pulling in unrelated home-page-only state
