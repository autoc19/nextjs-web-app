# Requirements Document: Auth

## Introduction

The **Auth** module powers user authentication for the EduLearn online learning platform. It covers registration, sign-in, sign-out, and session management. This foundation ensures reliable identity and enables personalized learning experiences.

As an MVP-critical feature, the Auth module uses a simplified yet secure implementation to prepare for future enhancements such as OAuth or multi-factor authentication.

## Alignment with Product Vision

Per the goals documented in `product.md`:

- The **user authentication system** is a core MVP feature.
- Supports **email + password registration**, **sign-in/sign-out**, and **session management**.
- Provides the prerequisite for **personalized learning progress tracking**.
- Follows the **Simplicity First** principle—only essential functionality ships in the MVP.

---

## Requirements

### REQ-AUTH-001: User Registration

**User Story:** As a new learner, I want to create an account with my email and password so I can start taking courses.

#### Acceptance Criteria

1. **WHEN** the user visits the registration page **THEN** the system **SHALL** display a form with name, email, password, and confirm password fields.
2. **WHEN** the user submits valid data **THEN** the system **SHALL** create the account and automatically sign the user in.
3. **IF** the email format is invalid **THEN** the system **SHALL** show the error “Please enter a valid email address.”
4. **IF** the password is fewer than 8 characters **THEN** the system **SHALL** show “Password must be at least 8 characters.”
5. **IF** the confirmation password does not match **THEN** the system **SHALL** show “Passwords must match.”
6. **IF** the email already exists **THEN** the system **SHALL** show “This email is already in use.”
7. **WHEN** registration succeeds **THEN** the system **SHALL** redirect the user to the dashboard.

---

### REQ-AUTH-002: User Sign-in

**User Story:** As a registered learner, I want to sign in with my email and password to access my content and progress.

#### Acceptance Criteria

1. **WHEN** the user visits the login page **THEN** the system **SHALL** render a form with email and password fields.
2. **WHEN** valid credentials are submitted **THEN** the system **SHALL** create a session and redirect to the dashboard.
3. **IF** the email format is invalid **THEN** the system **SHALL** show a client-side validation error.
4. **IF** the email or password is incorrect **THEN** the system **SHALL** display “Email or password is incorrect,” without revealing which field failed.
5. **WHEN** the form is submitting **THEN** the system **SHALL** show “Signing in…” and disable the submit button.
6. **WHEN** sign-in succeeds **THEN** the system **SHALL** redirect the user to the originally requested page or the dashboard.

---

### REQ-AUTH-003: User Sign-out

**User Story:** As an authenticated user, I want to sign out securely so my account stays protected.

#### Acceptance Criteria

1. **WHEN** the signed-in user clicks logout **THEN** the system **SHALL** clear the session and redirect to the home page.
2. **WHEN** sign-out completes **THEN** the system **SHALL** ensure protected pages are no longer accessible.
3. **IF** an unauthenticated user attempts to visit a protected page **THEN** the system **SHALL** redirect to the login page.

---

### REQ-AUTH-004: Session Management

**User Story:** As a user, I want the platform to remember my authenticated state so I don’t need to sign in repeatedly.

#### Acceptance Criteria

1. **WHEN** the user signs in successfully **THEN** the system **SHALL** create a persistent, cookie-based session.
2. **IF** a valid session exists **AND** the user navigates to login or register **THEN** the system **SHALL** redirect to the dashboard.
3. **IF** the session expires or becomes invalid **THEN** the system **SHALL** clear it and prompt the user to sign in again.
4. **WHEN** a protected page loads **THEN** the system **SHALL** verify the session inside a Server Component.

---

### REQ-AUTH-005: Protected Routes

**User Story:** As a platform administrator, I want only authenticated users to access certain routes to keep content secure.

#### Acceptance Criteria

1. **IF** an unauthenticated user visits `/dashboard` **THEN** the system **SHALL** redirect to `/login`.
2. **IF** an unauthenticated user visits `/courses/*` detail pages **THEN** the system **SHALL** redirect to `/login`.
3. **WHEN** redirecting to `/login` **THEN** the system **SHALL** store the original URL so the user can return after signing in.
4. **IF** an authenticated user visits a protected page **THEN** the system **SHALL** render the page content normally.

---

## Non-Functional Requirements

### Code Architecture and Modularity

Aligned with the Feature-Slice structure defined in `structure.md`:

- **Single Responsibility Principle**:
  - `actions/` contains only Server Actions.
  - `components/` contains only UI components.
  - `api/` contains only data-access logic.
  - `schemas/` contains only Zod validation schemas.

- **Modular Design**:
  - The Auth module exposes its API exclusively through `index.ts`.
  - Other modules may only import from `@/features/auth`.

- **Dependency Management**:
  - The Auth module does not depend on other feature modules.
  - It depends only on `@/components/ui` and `@/lib`.

- **Clear Interfaces**:
  - Export well-defined types (`User`, `Session`).
  - Server Actions return a unified result shape.

### Performance

Per `tech.md` and `15_Expert_Perf.md`:

- **Server-first**: authentication logic runs inside Server Components/Actions.
- **Streaming**: login and registration pages wrap forms in Suspense for instant shells.
- **Zero bundle bloat**: validation stays server-side to avoid client payloads.
- **LCP < 2.5 s**: authentication pages meet the performance budget.

### Security

- **Password safety**: passwords are hashed before storage (mock data permitted for MVP).
- **CSRF protection**: leverage the built-in protections from Server Actions.
- **Session security**: use HttpOnly, Secure cookies.
- **Error messaging**: avoid revealing whether the email or password failed (prevents enumeration).
- **Input validation**: enforce schemas on both client and server (shared Zod schemas).

### Reliability

- **Progressive enhancement**: forms must submit even if JavaScript is disabled.
- **Error handling**: every Server Action includes try/catch safeguards.
- **Status feedback**: users see immediate loading/success/error states after actions.

### Usability

Following `13_Expert_UI.md` and `14_Expert_Forms.md`:

- **Accessibility**:
  - Each field has an associated `<label>`.
  - Errors link to inputs via `aria-describedby`.
  - Focus shifts to the first failing field when validation errors occur.

- **Visual feedback**:
  - Submit buttons show loading states.
  - Errors use `text-red-500`.
  - Successful submission transitions smoothly to the destination page.

- **Form experience**:
  - Provide instant client validation (onBlur).
  - Use clear error copy.
  - Maintain logical tab order.

---

## Out of Scope (MVP)

The following capabilities are excluded from the MVP:

- OAuth social sign-in (Google, GitHub)
- Forgot password / password reset flows
- Email verification
- Multi-factor authentication (MFA)
- “Remember me” (extended sessions)
- Account settings / profile editing
