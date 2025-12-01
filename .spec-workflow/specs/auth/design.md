# Design Document: Auth

## Overview

The Auth module delivers EduLearn's end-to-end authentication solution. It uses a **Server Actions + cookie-based session** architecture aligned with Next.js App Router best practices to provide a secure, performant, and scalable identity layer.

### Core Design Principles
- **Server-first**: run all authentication logic on the server.
- **Progressive enhancement**: forms must function without JavaScript.
- **Type-safe**: enforce end-to-end types with shared Zod schemas.
- **Feature-Slice discipline**: expose functionality only through the Public API barrier.

---

## Steering Document Alignment

### Technical Standards (tech.md)

| Standard | Implementation |
|----------|----------------|
| App Router only | Use the `app/(auth)/` route group |
| Server Components by default | Pages stay on the server; forms live in client components |
| Server Actions for mutations | `login`, `register`, and `logout` all use `'use server'` |
| `useActionState` | Manage form state with the React 19 native hook |
| Zod validation | Share schemas between client and server |
| Tailwind CSS | Zero-runtime styling |
| Async cookies | Use `(await cookies()).get()` |

### Project Structure (structure.md)

```
src/features/auth/
├── components/          # UI components
│   ├── LoginForm.tsx
│   ├── RegisterForm.tsx
│   └── UserMenu.tsx
├── actions/             # Server Actions
│   ├── login.ts
│   ├── register.ts
│   └── logout.ts
├── api/                 # Data access
│   ├── getUser.ts
│   └── verifySession.ts
├── schemas/             # Zod schemas
│   ├── loginSchema.ts
│   └── registerSchema.ts
├── types/               # TypeScript types
│   └── index.ts
├── lib/                 # Internal utilities
│   ├── session.ts
│   └── password.ts
└── index.ts             # 🚧 Public API barrier
```

---

## Code Reuse Analysis

### Existing Components to Leverage

| Component | Source | Purpose |
|-----------|--------|---------|
| `Button` | `@/components/ui/button` | Submit and logout actions |
| `Input` | `@/components/ui/input` | Form inputs |
| `Card` | `@/components/ui/card` | Form container |
| `cn` | `@/lib/utils` | Conditional class merging |

### Integration Points

| Touchpoint | Description |
|------------|-------------|
| `app/(auth)/` | Authentication route group |
| `app/(platform)/layout.tsx` | Session validation for protected views |
| `middleware.ts` | Optional route protection (MVP handles it in layout) |

---

## Architecture

### Authentication Flow

```mermaid
flowchart TD
    subgraph Client ["Client (Browser)"]
        LoginPage["Login Page"]
        RegisterPage["Register Page"]
        Dashboard["Dashboard"]
    end

    subgraph Server ["Server (Next.js)"]
        subgraph Actions ["Server Actions"]
            LoginAction["login()"]
            RegisterAction["register()"]
            LogoutAction["logout()"]
        end
        
        subgraph API ["Data Access"]
            GetUser["getUser()"]
            VerifySession["verifySession()"]
        end
        
        subgraph Session ["Session Management"]
            CreateSession["createSession()"]
            DeleteSession["deleteSession()"]
        end
    end

    subgraph Storage ["Storage (MVP: Memory)"]
        Users["Users Store"]
        Sessions["Sessions Store"]
    end

    LoginPage -->|"formAction"| LoginAction
    RegisterPage -->|"formAction"| RegisterAction
    Dashboard -->|"Server Component"| GetUser
    
    LoginAction -->|"validate"| VerifySession
    LoginAction -->|"success"| CreateSession
    RegisterAction -->|"create user"| Users
    RegisterAction -->|"success"| CreateSession
    LogoutAction --> DeleteSession
    
    GetUser --> Sessions
    VerifySession --> Sessions
    CreateSession --> Sessions
    DeleteSession --> Sessions
```

### Modular Design Principles

- **Single-file responsibility**:
  - `login.ts` handles sign-in only.
  - `session.ts` encapsulates session operations.
  - `loginSchema.ts` defines validation rules.

- **Component isolation**:
  - `LoginForm` is a standalone client component.
  - It never fetches data; it focuses on form interactions.

- **Service-layer separation**:
  - `actions/` act as business logic entry points.
  - `api/` handles data access.
  - `lib/` provides internal helpers.

---

## Components and Interfaces

### LoginForm

- **Purpose**: User sign-in UI.
- **Type**: Client component (`'use client'`).
- **File**: `features/auth/components/LoginForm.tsx`.
- **Interface**:
  ```typescript
  // No props; self-contained component
  export function LoginForm(): JSX.Element
  ```
- **Dependencies**:
  - `useActionState` from `react`
  - `login` from `../actions/login`
  - `Button`, `Input` from `@/components/ui`
- **Implements**: REQ-AUTH-002

### RegisterForm

- **Purpose**: User sign-up UI.
- **Type**: Client component (`'use client'`).
- **File**: `features/auth/components/RegisterForm.tsx`.
- **Interface**:
  ```typescript
  export function RegisterForm(): JSX.Element
  ```
- **Dependencies**:
  - `useActionState` from `react`
  - `register` from `../actions/register`
  - `Button`, `Input` from `@/components/ui`
- **Implements**: REQ-AUTH-001

### UserMenu

- **Purpose**: Display user details and expose a logout action.
- **Type**: Client component (needs interactive handlers).
- **File**: `features/auth/components/UserMenu.tsx`.
- **Interface**:
  ```typescript
  interface UserMenuProps {
    user: User;
  }
  export function UserMenu({ user }: UserMenuProps): JSX.Element
  ```
- **Dependencies**:
  - `logout` from `../actions/logout`
  - `Avatar`, `Button` from `@/components/ui`
- **Implements**: REQ-AUTH-003

### login (Server Action)

- **Purpose**: Process sign-in submissions.
- **Type**: Server Action (`'use server'`).
- **File**: `features/auth/actions/login.ts`.
- **Interface**:
  ```typescript
  export async function login(
    prevState: LoginState | null,
    formData: FormData
  ): Promise<LoginState>
  
  type LoginState = {
    error?: string;
    fieldErrors?: {
      email?: string[];
      password?: string[];
    };
  } | null;
  ```
- **Dependencies**:
  - `loginSchema` from `../schemas`
  - `createSession` from `../lib/session`
  - `redirect` from `next/navigation`
- **Implements**: REQ-AUTH-002

### register (Server Action)

- **Purpose**: Handle sign-up submissions.
- **Type**: Server Action (`'use server'`).
- **File**: `features/auth/actions/register.ts`.
- **Interface**:
  ```typescript
  export async function register(
    prevState: RegisterState | null,
    formData: FormData
  ): Promise<RegisterState>
  
  type RegisterState = {
    error?: string;
    fieldErrors?: {
      name?: string[];
      email?: string[];
      password?: string[];
      confirmPassword?: string[];
    };
  } | null;
  ```
- **Implements**: REQ-AUTH-001

### logout (Server Action)

- **Purpose**: Terminate a session.
- **Type**: Server Action (`'use server'`).
- **File**: `features/auth/actions/logout.ts`.
- **Interface**:
  ```typescript
  export async function logout(): Promise<void>
  ```
- **Implements**: REQ-AUTH-003

### getUser

- **Purpose**: Fetch the current authenticated user.
- **Type**: Server-only function.
- **File**: `features/auth/api/getUser.ts`.
- **Interface**:
  ```typescript
  export async function getUser(): Promise<User | null>
  ```
- **Implements**: REQ-AUTH-004, REQ-AUTH-005

### verifySession

- **Purpose**: Validate session state.
- **Type**: Server-only function.
- **File**: `features/auth/api/verifySession.ts`.
- **Interface**:
  ```typescript
  export async function verifySession(): Promise<Session | null>
  ```
- **Implements**: REQ-AUTH-004

---

## Data Models

### User

```typescript
// features/auth/types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

// Internal use only
interface UserWithPassword extends User {
  passwordHash: string;
}
```

### Session

```typescript
// features/auth/types/index.ts
export interface Session {
  id: string;
  userId: string;
  expiresAt: Date;
}
```

### Zod Schemas

```typescript
// features/auth/schemas/loginSchema.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Please enter a password'),
});

export type LoginInput = z.infer<typeof loginSchema>;
```

```typescript
// features/auth/schemas/registerSchema.ts
import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(1, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords must match',
  path: ['confirmPassword'],
});

export type RegisterInput = z.infer<typeof registerSchema>;
```

---

## Session Management

### Cookie Configuration

```typescript
// features/auth/lib/session.ts
const SESSION_COOKIE_NAME = 'session';

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 60 * 60 * 24 * 7, // 7 days
};
```

### Session Operations

```typescript
// createSession: create a new session and set the cookie
export async function createSession(userId: string): Promise<Session>

// deleteSession: remove the session and clear the cookie
export async function deleteSession(): Promise<void>

// getSessionFromCookie: read the current session from cookies
export async function getSessionFromCookie(): Promise<Session | null>
```

### MVP Data Store

```typescript
// features/auth/lib/store.ts
// The MVP keeps data in memory; production will swap in a database

const users: Map<string, UserWithPassword> = new Map();
const sessions: Map<string, Session> = new Map();

// Seed user for testing
users.set('test@example.com', {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  passwordHash: '...', // hashed 'password123'
  createdAt: new Date(),
});
```

---

## Error Handling

### Error Scenarios

| Scenario | Handling | User impact |
|----------|----------|-------------|
| **Validation failure** | Return `fieldErrors` | Show field-level messaging |
| **Email already exists** | Return `error` | Display "This email is already in use" |
| **Sign-in failure** | Return `error` | Display "Email or password is incorrect" |
| **Session expired** | Clear cookie and redirect | Send user to the sign-in page |
| **Server error** | Catch exception, return generic error | Display "An error occurred. Please try again later." |

### Error Payload Format

```typescript
// Unified Action return signature
type ActionState<T extends Record<string, string[]>> = {
  error?: string;        // General error message
  fieldErrors?: T;       // Field-level errors
  success?: boolean;     // Optional success marker
} | null;
```

---

## Page Routes

### Route Structure

```
app/
├── (auth)/
│   ├── layout.tsx       # Authentication layout (centered card)
│   ├── login/
│   │   └── page.tsx     # Sign-in page
│   └── register/
│       └── page.tsx     # Sign-up page
│
└── (platform)/
    ├── layout.tsx       # Platform layout (includes session validation)
    └── dashboard/
        └── page.tsx     # Dashboard (protected)
```

### Route Protection

```typescript
// app/(platform)/layout.tsx
import { getUser } from '@/features/auth';
import { redirect } from 'next/navigation';

export default async function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();
  
  if (!user) {
    redirect('/login');
  }
  
  return (
    <div>
      {/* Header with UserMenu */}
      {children}
    </div>
  );
}
```

---

## Testing Strategy

### Unit Testing

- **Zod schemas**: validate all edge cases.
- **Session utilities**: cover session creation, lookup, and deletion.
- **Password utilities**: verify hashing and comparison.

```typescript
// __tests__/schemas/loginSchema.test.ts
describe('loginSchema', () => {
  it('should reject invalid email', () => {
    const result = loginSchema.safeParse({ email: 'invalid', password: '123' });
    expect(result.success).toBe(false);
  });
});
```

### Integration Testing

- **Server Actions**: exercise full sign-up and sign-in flows.
- **Session lifecycle**: confirm cookie creation and reading.

### End-to-End Testing

- **Sign-in flow**: Visit login page → fill form → submit → verify redirect.
- **Sign-up flow**: Visit register page → fill form → submit → confirm auto sign-in.
- **Sign-out flow**: Click logout → confirm session cleared → verify redirect.
- **Route protection**: Non-authenticated user visits protected page → confirm redirect to login.

---

## Public API (index.ts)

```typescript
// features/auth/index.ts

// Components
export { LoginForm } from './components/LoginForm';
export { RegisterForm } from './components/RegisterForm';
export { UserMenu } from './components/UserMenu';

// Actions
export { login } from './actions/login';
export { register } from './actions/register';
export { logout } from './actions/logout';

// API
export { getUser } from './api/getUser';
export { verifySession } from './api/verifySession';

// Types
export type { User, Session } from './types';
```
