## Purpose

Provides the reusable, theme-aware layout chrome (sidebar, topbar, content frame) that every
role dashboard mounts into, so dashboard pages only need to supply content — never rebuild
navigation, theming, or responsive behavior.

## ADDED Requirements

### Requirement: Dashboard shell renders sidebar, topbar, and content frame
The system SHALL provide a dashboard shell layout consisting of a sidebar, a topbar, and a
content area, such that any dashboard page renders by supplying only its content into the shell.

#### Scenario: Rendering a dashboard page
- **WHEN** a role dashboard composition root mounts the shell with page content as children
- **THEN** the shell renders the sidebar, topbar, and the supplied content in the content area
  without the page needing to define its own navigation chrome

### Requirement: Shell supports light and dark theme
The system SHALL render the dashboard shell correctly in both light and dark theme, honoring the
current theme value at all times, with dark theme fully styled as a first-class experience.

#### Scenario: Theme toggled while viewing a dashboard
- **WHEN** the user toggles the theme from the shell's topbar
- **THEN** the sidebar, topbar, and content frame immediately reflect the new theme's colors with
  no unstyled or mismatched regions

#### Scenario: Dashboard loaded with dark theme active
- **WHEN** a user with dark theme previously selected loads any dashboard route
- **THEN** the shell renders fully styled for dark theme on first paint

### Requirement: Sidebar is collapsible
The system SHALL allow the user to collapse and expand the sidebar, persisting the collapsed
state across navigations within the same session.

#### Scenario: Collapsing the sidebar
- **WHEN** the user activates the sidebar collapse control
- **THEN** the sidebar switches to a narrow icon-only layout and the content area expands to use
  the freed width

#### Scenario: Expanding the sidebar
- **WHEN** the user activates the sidebar expand control while collapsed
- **THEN** the sidebar returns to its full-width layout showing icons and labels

### Requirement: Sidebar becomes a mobile drawer on small viewports
The system SHALL present the sidebar as a dismissible off-canvas drawer on small viewports instead
of a persistent column, reusing the existing overlay/drawer interaction conventions.

#### Scenario: Opening navigation on a small viewport
- **WHEN** the user is on a small viewport and activates the navigation toggle in the topbar
- **THEN** the sidebar opens as an overlay drawer above the content

#### Scenario: Dismissing the mobile drawer
- **WHEN** the user selects a nav item or dismisses the drawer (backdrop click or close control)
  while the mobile drawer is open
- **THEN** the drawer closes and the underlying content is interactive again

### Requirement: Active route is visually indicated
The system SHALL visually mark the sidebar item corresponding to the current route as active.

#### Scenario: Navigating to a registered route
- **WHEN** the current URL matches a nav item's route (including a nested/child route)
- **THEN** that nav item (and its parent, if nested) is rendered in an active visual state and
  no other item is marked active

### Requirement: Topbar exposes theme toggle and user menu
The system SHALL render a theme toggle control and a user menu (showing the current user's
identity and a sign-out affordance) in the shell's topbar.

#### Scenario: Opening the user menu
- **WHEN** the user activates the user menu control in the topbar
- **THEN** a menu opens showing the current user's identity and available account actions

### Requirement: Shell is domain-agnostic and portable
The dashboard shell SHALL NOT contain FixMate-specific business logic, copy, or data fetching; it
SHALL accept navigation data, user identity data, and content only via props/config, so it can be
reused unmodified in another project.

#### Scenario: Reusing the shell in a different project context
- **WHEN** the shell is given a different navigation config and user identity data than
  FixMate's
- **THEN** it renders correctly with no FixMate-specific code paths or hardcoded copy affecting
  the result
