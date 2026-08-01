## Purpose

Gives FixMate a single, consistent dark visual identity across every page — no light/dark toggle,
no system-preference branching — so the whole app renders one deliberate look every time.

## ADDED Requirements

### Requirement: Single dark appearance
The app SHALL render in one fixed dark appearance for every visitor, regardless of OS-level
light/dark preference.

#### Scenario: Visitor with a light OS preference
- **WHEN** a visitor whose OS is set to light mode loads any page
- **THEN** the app renders in the same dark appearance as any other visitor

#### Scenario: Visitor with a dark OS preference
- **WHEN** a visitor whose OS is set to dark mode loads any page
- **THEN** the app renders in the same dark appearance as any other visitor

### Requirement: No theme toggle control
The app SHALL NOT expose a control for switching appearance — there is exactly one look.

#### Scenario: Visitor looks for a theme switch
- **WHEN** a visitor inspects the navbar or any other page chrome
- **THEN** no light/dark toggle control is present

### Requirement: Appearance applies platform-wide
The single dark appearance SHALL apply consistently to every page and design-system component.

#### Scenario: Visitor navigates between pages
- **WHEN** a visitor moves from the home page to any other route
- **THEN** the other route renders with the same dark background, text, and accent colors
