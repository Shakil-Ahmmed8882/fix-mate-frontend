## Purpose

Provides a single, declarative source of truth for dashboard navigation so that every route
appearing in the sidebar or navbar is defined once and automatically reflected in both, filtered
by the viewer's role.

## ADDED Requirements

### Requirement: Navigation is defined in a single declarative registry
The system SHALL define all dashboard navigation entries (label, icon, href, allowed roles, and
optional child entries or badge) in one declarative registry, and both the sidebar and the
dashboard navbar SHALL render from that registry rather than from hand-written per-role
navigation lists.

#### Scenario: Adding a new dashboard route
- **WHEN** a developer adds one new entry to the navigation registry
- **THEN** the new entry appears in the sidebar (and navbar, if applicable to that entry) without
  any change to sidebar or navbar component code

#### Scenario: Removing a dashboard route
- **WHEN** a developer removes an entry from the navigation registry
- **THEN** the entry no longer appears in the sidebar or navbar

#### Scenario: Reordering dashboard routes
- **WHEN** a developer changes the order of entries in the navigation registry
- **THEN** the sidebar and navbar render the entries in the new order

### Requirement: Navigation entries are filtered by role
The system SHALL render only the navigation entries whose allowed roles include the current
viewer's role (`CUSTOMER`, `TECHNICIAN`, or `ADMIN`).

#### Scenario: Customer viewing the dashboard
- **WHEN** the current role is `CUSTOMER`
- **THEN** only registry entries whose allowed roles include `CUSTOMER` are rendered in the
  sidebar and navbar

#### Scenario: Entry allowed for multiple roles
- **WHEN** a registry entry's allowed roles include both `TECHNICIAN` and `ADMIN`
- **THEN** the entry renders for viewers in either role

### Requirement: Navigation entries support nested children
The system SHALL support a navigation entry declaring child entries, rendered as an expandable
group in the sidebar.

#### Scenario: Entry with children rendered
- **WHEN** a registry entry declares one or more child entries visible to the current role
- **THEN** the sidebar renders the parent entry as an expandable group containing its visible
  children

### Requirement: Registry entries are strongly typed
The system SHALL define the navigation registry using a typed shape (label, href, icon, roles,
optional children, optional badge) so that malformed entries (missing required fields, invalid
role values) are caught at compile time.

#### Scenario: Invalid role value in a registry entry
- **WHEN** a developer assigns a role value to a registry entry that is not one of
  `CUSTOMER`/`TECHNICIAN`/`ADMIN`
- **THEN** the project fails to type-check
