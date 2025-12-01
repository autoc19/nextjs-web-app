# Tasks Document: Auth

## Overview

Convert the Auth design document into executable atomic tasks. Each task should touch 1–3 files and include clear completion criteria.

---

## Phase 1: Infrastructure

- [x] 1. Create foundational UI components
  - **Files**: 
    - `src/components/ui/button.tsx`
    - `src/components/ui/input.tsx`
    - `src/components/ui/card.tsx`
  - **Purpose**: Establish the design system atoms consumed by Auth forms
  - **_Leverage**: Tailwind CSS, `src/lib/utils.ts` (cn function)
  - **_Requirements**: NFR-Usability, NFR-Performance
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Frontend Developer specializing in React component design and Tailwind CSS
    
    **Task**: Create reusable UI components (Button, Input, Card) following the design system defined in `13_Expert_UI.md`. These are pure presentational components with zero business logic.
    
    **Restrictions**:
    - Must use Tailwind CSS only (no CSS-in-JS)
    - Follow `text-slate-900` for headings, `text-slate-600` for body
    - Use consistent border radius (`rounded-lg` for cards, `rounded-md` for buttons/inputs)
    - No business logic in these components
    - Must support `ref` forwarding as regular prop (not forwardRef)
    
    **_Leverage**:
    - Create `src/lib/utils.ts` with `cn()` function using `clsx` + `tailwind-merge`
    
    **Success**:
    - Button supports variants (primary, secondary, outline), sizes (sm, md, lg), disabled state, loading state
    - Input supports label, error message with `aria-describedby`, disabled state
    - Card supports header, content, footer slots
    - All components are accessible (proper ARIA attributes)
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement the components
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 2. Create Auth type definitions
  - **Files**: 
    - `src/features/auth/types/index.ts`
  - **Purpose**: Define TypeScript types such as User and Session
  - **_Leverage**: TypeScript strict mode
  - **_Requirements**: Design - Data Models
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: TypeScript Developer specializing in type systems
    
    **Task**: Create TypeScript interfaces for Auth module data structures as defined in design.md Data Models section.
    
    **Restrictions**:
    - Only export public types (User, Session)
    - Internal types (UserWithPassword) should not be exported
    - Use strict TypeScript (no `any`)
    
    **_Leverage**: None (new file)
    
    **Success**:
    - `User` interface with id, name, email, createdAt
    - `Session` interface with id, userId, expiresAt
    - `UserWithPassword` internal interface (not exported)
    - All types compile without errors
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement the types
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 3. Create Zod validation schemas
  - **Files**: 
    - `src/features/auth/schemas/loginSchema.ts`
    - `src/features/auth/schemas/registerSchema.ts`
  - **Purpose**: Define shared form validation rules for client and server
  - **_Leverage**: Zod library
  - **_Requirements**: REQ-AUTH-001 (AC 3-5), REQ-AUTH-002 (AC 3), NFR-Security
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Backend Developer with expertise in validation and Zod
    
    **Task**: Create Zod schemas for login and register forms as defined in design.md Zod Schemas section.
    
    **Restrictions**:
    - Error messages must use the English copies defined in requirements (update existing Chinese strings)
    - Export both the schema and the inferred type
    - `registerSchema` must use `.refine()` to confirm password equality
    
    **_Leverage**: 
    - Install `zod` package if not present
    
    **Success**:
    - `loginSchema`: email (valid format), password (min 1)
    - `registerSchema`: name (min 1), email (valid), password (min 8), confirmPassword (matches password)
    - Types exported: `LoginInput`, `RegisterInput`
    - All validation messages match the English copies in requirements
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Install zod if needed, implement schemas
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

## Phase 2: Session Management

- [x] 4. Create the MVP data store
  - **Files**: 
    - `src/features/auth/lib/store.ts`
  - **Purpose**: In-memory data store for users and sessions during the MVP
  - **_Leverage**: `src/features/auth/types`
  - **_Requirements**: Design - MVP data store
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Backend Developer
    
    **Task**: Create in-memory data store for MVP phase with users and sessions Maps.
    
    **Restrictions**:
    - Use `Map` for storage (not plain objects)
    - Include a pre-seeded test user
    - This is an internal module, not exported from index.ts
    
    **_Leverage**: 
    - `src/features/auth/types` for type definitions
    
    **Success**:
    - `users` Map with `UserWithPassword`
    - `sessions` Map with `Session`
    - Pre-seeded test user: email `test@example.com`, password `password123`
    - CRUD helper functions: `findUserByEmail`, `createUser`, `findSessionById`, `createSession`, `deleteSession`
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement the store
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 5. Create password utilities
  - **Files**: 
    - `src/features/auth/lib/password.ts`
  - **Purpose**: Password hashing and verification helpers
  - **_Leverage**: Node.js crypto (simplified for MVP)
  - **_Requirements**: NFR-Security
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Security Engineer
    
    **Task**: Create password hashing and verification utilities.
    
    **Restrictions**:
    - MVP can use simple hashing (`crypto.createHash`)
    - Production should use bcrypt (leave a comment for future work)
    - Functions must be async for future bcrypt compatibility
    
    **_Leverage**: Node.js `crypto` module
    
    **Success**:
    - `hashPassword(password: string): Promise<string>`
    - `verifyPassword(password: string, hash: string): Promise<boolean>`
    - Both functions work correctly with the seeded test user
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement password utilities
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 6. Create session management utilities
  - **Files**: 
    - `src/features/auth/lib/session.ts`
  - **Purpose**: Handle session creation, validation, deletion, and cookie operations
  - **_Leverage**: `next/headers` (cookies), `src/features/auth/lib/store.ts`
  - **_Requirements**: REQ-AUTH-004, Design - Session Management
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Backend Developer with expertise in session management
    
    **Task**: Create session management utilities with cookie operations as defined in design.md Session Management section.
    
    **Restrictions**:
    - Use `(await cookies())` for async cookie access (Next.js modern standard)
    - Cookies must be HttpOnly, Secure (in production), SameSite=Lax
    - Sessions expire in 7 days
    
    **_Leverage**: 
    - `next/headers` for cookies
    - `src/features/auth/lib/store.ts` for session storage
    - `crypto.randomUUID()` for session ID
    
    **Success**:
    - `createSession(userId: string): Promise<Session>` – creates a session and sets the cookie
    - `deleteSession(): Promise<void>` – deletes the session and clears the cookie
    - `getSessionFromCookie(): Promise<Session | null>` – reads and validates the session
    - Cookie configuration matches the design spec
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement session utilities
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

## Phase 3: Server Actions

- [x] 7. Create register Server Action
  - **Files**: 
    - `src/features/auth/actions/register.ts`
  - **Purpose**: Handle user registration logic
  - **_Leverage**: `schemas/registerSchema`, `lib/store`, `lib/password`, `lib/session`
  - **_Requirements**: REQ-AUTH-001
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Full-stack Developer with expertise in Next.js Server Actions
    
    **Task**: Create the register Server Action following the interface described in design.md.
    
    **Restrictions**:
    - Must use the `'use server'` directive
    - Must validate with the Zod schema on the server
    - Must check whether the email already exists
    - Must hash the password before storing
    - Must create a session and redirect on success
    - Error messaging must not reveal whether the email exists
    
    **_Leverage**: 
    - `../schemas/registerSchema` for validation
    - `../lib/store` for user creation
    - `../lib/password` for hashing
    - `../lib/session` for session creation
    - `next/navigation` for redirect
    
    **Success**:
    - Returns `RegisterState` with `fieldErrors` when validation fails
    - Returns the error "This email is already in use" if the address exists
    - Creates the user with a hashed password
    - Creates a session and redirects to `/dashboard` on success
    - Handles unexpected errors gracefully
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement register action
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 8. Create login Server Action
  - **Files**: 
    - `src/features/auth/actions/login.ts`
  - **Purpose**: Handle user sign-in logic
  - **_Leverage**: `schemas/loginSchema`, `lib/store`, `lib/password`, `lib/session`
  - **_Requirements**: REQ-AUTH-002
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Full-stack Developer with expertise in Next.js Server Actions
    
    **Task**: Create the login Server Action following the interface described in design.md.
    
    **Restrictions**:
    - Must use the `'use server'` directive
    - Must validate with the Zod schema
    - Must verify the password against the stored hash
    - Error message must remain the generic "Email or password is incorrect"
    - Must create a session and redirect on success
    
    **_Leverage**: 
    - `../schemas/loginSchema` for validation
    - `../lib/store` for user lookup
    - `../lib/password` for verification
    - `../lib/session` for session creation
    - `next/navigation` for redirect
    
    **Success**:
    - Returns `LoginState` with `fieldErrors` when validation fails
    - Returns error "Email or password is incorrect" when credentials are invalid
    - Creates a session and redirects to `/dashboard` on success
    - Handles unexpected errors gracefully
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement login action
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 9. Create logout Server Action
  - **Files**: 
    - `src/features/auth/actions/logout.ts`
  - **Purpose**: Handle user sign-out logic
  - **_Leverage**: `lib/session`
  - **_Requirements**: REQ-AUTH-003
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Full-stack Developer with expertise in Next.js Server Actions
    
    **Task**: Create the logout Server Action following the interface described in design.md.
    
    **Restrictions**:
    - Must use the `'use server'` directive
    - Must delete the session and clear the cookie
    - Must redirect to the home page `/`
    
    **_Leverage**: 
    - `../lib/session` for session deletion
    - `next/navigation` for redirect
    
    **Success**:
    - Deletes the session from the store
    - Clears the session cookie
    - Redirects to `/`
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement logout action
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

## Phase 4: Data Access API

- [x] 10. Create getUser API
  - **Files**: 
    - `src/features/auth/api/getUser.ts`
  - **Purpose**: Retrieve the currently authenticated user
  - **_Leverage**: `lib/session`, `lib/store`
  - **_Requirements**: REQ-AUTH-004, REQ-AUTH-005
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Backend Developer
    
    **Task**: Create getUser function to retrieve current authenticated user.
    
    **Restrictions**:
    - Server-only function (no 'use server', just an async function)
    - Must validate the session from cookies
    - Must return a User (without password data) or null
    
    **_Leverage**: 
    - `../lib/session` for session retrieval
    - `../lib/store` for user lookup
    
    **Success**:
    - Returns `User | null`
    - Returns null if no session or invalid session
    - Returns User object (without passwordHash) if valid
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement getUser function
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 11. Create verifySession API
  - **Files**: 
    - `src/features/auth/api/verifySession.ts`
  - **Purpose**: Validate session state
  - **_Leverage**: `lib/session`
  - **_Requirements**: REQ-AUTH-004
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Backend Developer
    
    **Task**: Create verifySession function to check session validity.
    
    **Restrictions**:
    - Server-only function
    - Must ensure the session exists and has not expired
    
    **_Leverage**: 
    - `../lib/session` for session retrieval
    
    **Success**:
    - Returns `Session | null`
    - Returns null if no session, expired, or invalid
    - Returns Session if valid
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement verifySession function
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

## Phase 5: UI Components

- [x] 12. Create LoginForm component
  - **Files**: 
    - `src/features/auth/components/LoginForm.tsx`
  - **Purpose**: Sign-in form UI
  - **_Leverage**: `@/components/ui`, `useActionState`, `actions/login`
  - **_Requirements**: REQ-AUTH-002, NFR-Usability
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Frontend Developer with expertise in React forms and accessibility
    
    **Task**: Create LoginForm client component following design.md LoginForm interface.
    
    **Restrictions**:
    - Must use `'use client'` directive
    - Must use `useActionState` from React (not useFormState)
    - Must show loading state on submit button
    - Must display field errors with `aria-describedby`
    - Must display general error message
    
    **_Leverage**: 
    - `@/components/ui/button` for submit button
    - `@/components/ui/input` for form fields
    - `@/components/ui/card` for form container
    - `../actions/login` for form action
    
    **Success**:
    - Form with email and password fields
    - Submit button shows "Signing in…" when pending
    - Field errors displayed below each field
    - General error displayed at top
    - Accessible with proper labels and ARIA
    - Includes a link to the registration page
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement LoginForm component
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 13. Create RegisterForm component
  - **Files**: 
    - `src/features/auth/components/RegisterForm.tsx`
  - **Purpose**: Sign-up form UI
  - **_Leverage**: `@/components/ui`, `useActionState`, `actions/register`
  - **_Requirements**: REQ-AUTH-001, NFR-Usability
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Frontend Developer with expertise in React forms and accessibility
    
    **Task**: Create RegisterForm client component following design.md RegisterForm interface.
    
    **Restrictions**:
    - Must use `'use client'` directive
    - Must use `useActionState` from React
    - Must show loading state on submit button
    - Must display field errors with `aria-describedby`
    - Fields: name, email, password, confirmPassword
    
    **_Leverage**: 
    - `@/components/ui/button` for submit button
    - `@/components/ui/input` for form fields
    - `@/components/ui/card` for form container
    - `../actions/register` for form action
    
    **Success**:
    - Form with name, email, password, and confirmPassword fields
    - Submit button shows "Registering…" when pending
    - Field errors displayed below each field
    - General error displayed at top
    - Accessible with proper labels and ARIA
    - Includes a link to the login page
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement RegisterForm component
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 14. Create UserMenu component
  - **Files**: 
    - `src/features/auth/components/UserMenu.tsx`
  - **Purpose**: User menu displaying profile info and logout action
  - **_Leverage**: `@/components/ui`, `actions/logout`
  - **_Requirements**: REQ-AUTH-003
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Frontend Developer
    
    **Task**: Create UserMenu client component following design.md UserMenu interface.
    
    **Restrictions**:
    - Must use `'use client'` directive
    - Must accept `user` prop
    - Logout uses form with action (not onClick fetch)
    
    **_Leverage**: 
    - `@/components/ui/button` for logout button
    - `../actions/logout` for logout action
    
    **Success**:
    - Displays user name
    - Logout button triggers logout action
    - Clean, minimal design
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement UserMenu component
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

## Phase 6: Public API & Routes

- [x] 15. Create Auth module Public API
  - **Files**: 
    - `src/features/auth/index.ts`
  - **Purpose**: Export the module's public API and enforce the boundary
  - **_Leverage**: All auth module files
  - **_Requirements**: Design - Public API
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Software Architect
    
    **Task**: Create index.ts as the Public API barrier for auth module.
    
    **Restrictions**:
    - Only export what's defined in design.md Public API section
    - Do not export internal utilities (lib/*)
    - Use named exports, not default
    
    **_Leverage**: All previously created auth module files
    
    **Success**:
    - Exports: LoginForm, RegisterForm, UserMenu (components)
    - Exports: login, register, logout (actions)
    - Exports: getUser, verifySession (api)
    - Exports: User, Session types
    - No internal modules exposed
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement index.ts
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 16. Create Auth layout
  - **Files**: 
    - `src/app/(auth)/layout.tsx`
  - **Purpose**: Shared authentication layout (centered card style)
  - **_Leverage**: Tailwind CSS
  - **_Requirements**: Design - Page Routes
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Frontend Developer
    
    **Task**: Create auth route group layout with centered card design.
    
    **Restrictions**:
    - Server Component (no 'use client')
    - Centered layout with max-width container
    - Should redirect to dashboard if already logged in
    
    **_Leverage**: 
    - `@/features/auth` for getUser
    - Tailwind CSS for styling
    
    **Success**:
    - Centered layout with proper spacing
    - Redirects to /dashboard if user is logged in
    - Clean, minimal design
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement auth layout
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 17. Create login page
  - **Files**: 
    - `src/app/(auth)/login/page.tsx`
  - **Purpose**: Sign-in page
  - **_Leverage**: `@/features/auth`
  - **_Requirements**: REQ-AUTH-002
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Frontend Developer
    
    **Task**: Create login page using LoginForm component.
    
    **Restrictions**:
    - Server Component page
    - Import LoginForm from `@/features/auth` (Public API)
    
    **_Leverage**: 
    - `@/features/auth` for LoginForm
    
    **Success**:
    - Page title "Sign in"
    - Renders the LoginForm component
    - Provides appropriate metadata for SEO
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement login page
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 18. Create register page
  - **Files**: 
    - `src/app/(auth)/register/page.tsx`
  - **Purpose**: Sign-up page
  - **_Leverage**: `@/features/auth`
  - **_Requirements**: REQ-AUTH-001
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Frontend Developer
    
    **Task**: Create register page using RegisterForm component.
    
    **Restrictions**:
    - Server Component page
    - Import RegisterForm from `@/features/auth` (Public API)
    
    **_Leverage**: 
    - `@/features/auth` for RegisterForm
    
    **Success**:
    - Page title "Register"
    - Renders the RegisterForm component
    - Provides appropriate metadata for SEO
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement register page
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 19. Create platform layout (protected routes)
  - **Files**: 
    - `src/app/(platform)/layout.tsx`
  - **Purpose**: Platform layout with built-in session guard
  - **_Leverage**: `@/features/auth`
  - **_Requirements**: REQ-AUTH-005
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Full-stack Developer
    
    **Task**: Create the platform layout with an authentication guard as outlined in the design.md route protection section.
    
    **Restrictions**:
    - Server Component
    - Must redirect to /login if not authenticated
    - Include UserMenu in header
    
    **_Leverage**: 
    - `@/features/auth` for getUser, UserMenu
    - `next/navigation` for redirect
    
    **Success**:
    - Redirects to /login if no user
    - Displays header with UserMenu
    - Renders children content
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement platform layout
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

- [x] 20. Create dashboard page
  - **Files**: 
    - `src/app/(platform)/dashboard/page.tsx`
  - **Purpose**: User dashboard (example protected page)
  - **_Leverage**: `@/features/auth`
  - **_Requirements**: REQ-AUTH-005
  - **_Prompt**: |
    Implement the task for spec auth, first run spec-workflow-guide to get the workflow guide then implement the task:
    
    **Role**: Frontend Developer
    
    **Task**: Create dashboard page as a protected route example.
    
    **Restrictions**:
    - Server Component
    - Can access user from getUser (already verified by layout)
    - Simple welcome message for MVP
    
    **_Leverage**: 
    - `@/features/auth` for getUser
    
    **Success**:
    - Displays "Welcome back, {user.name}!"
    - Shows the user's email address
    - Provides a simple dashboard layout
    
    **Instructions**:
    1. Mark this task as in-progress `[-]` in tasks.md
    2. Implement dashboard page
    3. Log implementation with `log-implementation` tool
    4. Mark task as complete `[x]` in tasks.md

---

## Summary

| Phase | Tasks | Files |
|-------|-------|-------|
| 1. Infrastructure | 1-3 | UI components, types, schemas |
| 2. Session Management | 4-6 | store, password, session |
| 3. Server Actions | 7-9 | register, login, logout |
| 4. Data Access | 10-11 | getUser, verifySession |
| 5. UI Components | 12-14 | LoginForm, RegisterForm, UserMenu |
| 6. Routes | 15-20 | index.ts, layouts, pages |

**Total**: 20 tasks
