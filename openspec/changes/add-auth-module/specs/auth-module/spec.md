## Purpose

Provides a portable, self-contained UI module for authenticating FixMate users — login,
registration with role selection, forgot-password, and reset-password — so any Next.js host app
can drop it in and get a polished, dark-theme auth flow wired to a backend auth API.

## ADDED Requirements

### Requirement: Login form
The system SHALL provide a login page where a user submits email and password and, on success, is
handed the backend's auth response for the host app to consume.

#### Scenario: Successful login
- **WHEN** a user submits a valid email and password
- **THEN** the system calls the login endpoint, and on success surfaces the returned session data
  to the host app and shows a success state

#### Scenario: Invalid credentials
- **WHEN** a user submits an email/password pair the backend rejects
- **THEN** the system shows the backend's error message inline near the form without clearing the
  email field

#### Scenario: Client-side validation blocks empty submission
- **WHEN** a user submits the login form with an empty email or password field
- **THEN** the system shows a field-level validation error and does not call the login endpoint

#### Scenario: Submission in flight
- **WHEN** a login request is pending
- **THEN** the submit control shows a loading state and is disabled to prevent duplicate submits

### Requirement: Registration form with role selection
The system SHALL provide a registration page collecting the fields the backend requires (at least
name, email, password, and role) where the user picks `CUSTOMER` or `TECHNICIAN`; `ADMIN` SHALL
NOT be a selectable option.

#### Scenario: Successful registration
- **WHEN** a user completes all required fields, selects a role, and submits
- **THEN** the system calls the registration endpoint and, on success, shows a success state
  directing the user toward login (or wherever the host app routes post-registration)

#### Scenario: Duplicate account
- **WHEN** the backend rejects registration because the email is already in use
- **THEN** the system shows that error inline near the email field

#### Scenario: Password confirmation mismatch
- **WHEN** a user enters a confirmation password that does not match the password field
- **THEN** the system shows a validation error and does not submit

#### Scenario: Role is required
- **WHEN** a user attempts to submit without selecting `CUSTOMER` or `TECHNICIAN`
- **THEN** the system shows a validation error and does not submit

### Requirement: Forgot-password request
The system SHALL provide a page where a user submits their email to request a password reset, and
SHALL show the same success confirmation regardless of whether the email exists in the system.

#### Scenario: Valid email submitted
- **WHEN** a user submits an email in the correct format
- **THEN** the system calls the forgot-password endpoint and shows a confirmation state telling the
  user to check their email

#### Scenario: Malformed email blocked client-side
- **WHEN** a user submits a value that is not a valid email format
- **THEN** the system shows a validation error and does not call the endpoint

### Requirement: Reset-password with token
The system SHALL provide a page that accepts a reset token (from the URL) and a new password, and
SHALL reject submission if the token is missing before calling the backend.

#### Scenario: Successful reset
- **WHEN** a user arrives with a valid token and submits a new password meeting the strength
  requirements
- **THEN** the system calls the reset-password endpoint and, on success, shows a confirmation
  state directing the user to log in with the new password

#### Scenario: Missing or malformed token
- **WHEN** the reset page loads without a token present in the URL
- **THEN** the system shows an error state explaining the link is invalid and does not render a
  usable submit control

#### Scenario: Expired or invalid token rejected by backend
- **WHEN** the backend rejects the reset request because the token is expired or invalid
- **THEN** the system shows that error and offers a way back to the forgot-password page

#### Scenario: Weak new password blocked client-side
- **WHEN** a user enters a new password that fails the module's password-strength rules
- **THEN** the system shows a validation error and does not submit

### Requirement: Shared dark-theme visual shell
All four auth pages SHALL share one visual shell (consistent background, spacing, branding slot)
rendered in a dark theme, so the module's polish is consistent across pages.

#### Scenario: Consistent shell across pages
- **WHEN** a user navigates between login, register, forgot-password, and reset-password
- **THEN** the surrounding layout chrome (background, container, branding area) remains visually
  consistent, only the form content changes

### Requirement: Portability across host projects
The module SHALL depend only on generic, swappable primitives (design-system/UI components and a
configurable API client) and SHALL NOT import from any other feature module, so it can be copied
into a different project by updating configuration rather than rewriting logic.

#### Scenario: No cross-feature-module imports
- **WHEN** the module's source files are inspected
- **THEN** none of them import from a sibling feature module outside `modules/auth` (e.g. no
  import from a `modules/booking` or `modules/service`)

#### Scenario: Endpoint paths are configurable, not hardcoded inline everywhere
- **WHEN** the module needs to call a backend endpoint
- **THEN** the endpoint path is defined in one place within the module's service layer, not
  duplicated across components

### Requirement: Inline error and loading feedback
Every form in the module SHALL surface backend and validation errors inline near the relevant
field or form, and SHALL communicate pending network requests via a loading state on the
triggering control.

#### Scenario: Network/server error surfaced
- **WHEN** any auth request fails for a reason other than field-level validation (e.g. server
  error, network failure)
- **THEN** the system shows a non-blocking inline error message and leaves the user's entered data
  intact
