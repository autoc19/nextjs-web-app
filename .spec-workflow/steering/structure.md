# Project Structure

## Directory Organization

Built on the Feature-Slice architecture defined in `10_Expert_Arch.md` and implemented as a **Modular Monolith**.

```
nextjs-web-app/
├── .spec-workflow/          # Spec workflow configuration
│   ├── steering/            # Project steering documents
│   ├── specs/               # Feature specifications
│   └── templates/           # Documentation templates
│
├── docs/                    # Project references
│   └── web-app-dev-docs/    # Expert guides (source of truth)
│
├── public/                  # Static assets
│   ├── images/              # Image files
│   └── fonts/               # Local fonts (optional)
│
└── src/
    ├── app/                 # 🌐 Routing entry point (thin orchestration layer)
    │   │                    # Responsibility: map URLs to feature views
    │   │                    # Rules: no business logic, no direct DB calls
    │   │
    │   ├── (marketing)/     # Marketing pages
    │   │   ├── page.tsx     # Landing page
    │   │   └── about/       # About page
    │   │
    │   ├── (platform)/      # Authenticated area
    │   │   ├── layout.tsx   # Platform layout (sidebar, navigation)
    │   │   ├── dashboard/   # User dashboard
    │   │   └── courses/     # Course views
    │   │       ├── page.tsx           # Course list
    │   │       └── [courseId]/        # Dynamic routes
    │   │           └── page.tsx       # Course detail
    │   │
    │   ├── (auth)/          # Authentication routes
    │   │   ├── login/       # Sign-in page
    │   │   └── register/    # Sign-up page
    │   │
    │   ├── api/             # API routes (webhooks only)
    │   │
    │   ├── layout.tsx       # Root layout (providers, fonts)
    │   ├── globals.css      # Global styles (Tailwind directives)
    │   ├── loading.tsx      # App-wide loading UI
    │   ├── error.tsx        # Global error boundary (Client Component)
    │   └── not-found.tsx    # 404 page
    │
    ├── features/            # 🧩 Domain logic modules (Lego blocks)
    │   │                    # Responsibility: everything domain specific
    │   │
    │   ├── auth/            # Authentication module
    │   │   ├── components/  # UI: LoginForm, RegisterForm, UserAvatar
    │   │   ├── actions/     # Server Actions: login, logout, register
    │   │   ├── hooks/       # Client hooks: useCurrentUser
    │   │   ├── api/         # Data access: getUser, verifySession
    │   │   ├── schemas/     # Zod schemas: loginSchema, registerSchema
    │   │   ├── types/       # TypeScript types
    │   │   └── index.ts     # 🚧 Public API barrier
    │   │
    │   ├── courses/         # Courses module
    │   │   ├── components/  # UI: CourseCard, CourseList, CourseDetail
    │   │   ├── actions/     # Server Actions: enrollCourse
    │   │   ├── api/         # Data access: getCourses, getCourseById
    │   │   ├── types/       # TypeScript types: Course, Lesson
    │   │   └── index.ts     # 🚧 Public API barrier
    │   │
    │   ├── learning/        # Learning progress module
    │   │   ├── components/  # UI: ProgressBar, LessonViewer
    │   │   ├── actions/     # Server Actions: updateProgress
    │   │   ├── api/         # Data access: getProgress
    │   │   └── index.ts     # 🚧 Public API barrier
    │   │
    │   └── shared/          # 🔄 Shared domain core
    │       ├── formatting/  # Date and currency formatters
    │       ├── permissions/ # Role definitions
    │       └── types/       # Shared DTOs
    │
    ├── components/          # 🎨 Design system (pure UI)
    │   │                    # Responsibility: look and feel only
    │   │
    │   ├── ui/              # Atomic components
    │   │   ├── button.tsx
    │   │   ├── input.tsx
    │   │   ├── card.tsx
    │   │   ├── badge.tsx
    │   │   ├── avatar.tsx
    │   │   └── skeleton.tsx
    │   │
    │   └── layouts/         # Layout components
    │       ├── header.tsx
    │       ├── footer.tsx
    │       ├── sidebar.tsx
    │       └── navbar.tsx
    │
    └── lib/                 # 🔌 Infrastructure adapters
        │                    # Responsibility: connect to external world
        │
        ├── db.ts            # Database client (MVP: mock data)
        ├── auth.ts          # Authentication utilities
        └── utils.ts         # Shared helpers (cn, formatDate, etc.)
```

---

## Naming Conventions

### Files

| Type | Naming rule | Example |
|------|-------------|---------|
| **React Components** | `PascalCase.tsx` | `CourseCard.tsx` |
| **Server Actions** | `camelCase.ts` | `createCourse.ts` |
| **Hooks** | `use[Name].ts` | `useCurrentUser.ts` |
| **Schemas** | `[name]Schema.ts` | `loginSchema.ts` |
| **Types** | `types.ts` or `[name].types.ts` | `course.types.ts` |
| **Utilities** | `camelCase.ts` | `formatDate.ts` |
| **Tests** | `[filename].test.tsx` | `CourseCard.test.tsx` |

### Code

| Type | Naming rule | Example |
|------|-------------|---------|
| **Components** | `PascalCase` | `CourseCard` |
| **Functions** | `camelCase` | `getCourseById` |
| **Constants** | `UPPER_SNAKE_CASE` | `MAX_COURSES_PER_PAGE` |
| **Variables** | `camelCase` | `courseList` |
| **Types/Interfaces** | `PascalCase` | `Course`, `UserProfile` |
| **Zod Schemas** | `camelCase` + `Schema` | `loginSchema` |

---

## Import Patterns

### Import Order

```typescript
// 1. External dependencies
import { Suspense } from 'react';
import Link from 'next/link';

// 2. Internal features (via Public API)
import { LoginForm, useCurrentUser } from '@/features/auth';
import { CourseList } from '@/features/courses';

// 3. Design system components
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// 4. Lib utilities
import { cn } from '@/lib/utils';

// 5. Types (type-only imports)
import type { Course } from '@/features/courses';

// 6. Relative imports within the same feature
import { CourseCard } from './CourseCard';
```

### Path Aliases

```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### 🚧 Public API Barrier Rule

```typescript
// ✅ Correct: import through index.ts
import { UserAvatar, useCurrentUser } from '@/features/auth';

// ❌ Forbidden: bypassing the barrier
import { UserAvatar } from '@/features/auth/components/UserAvatar';
```

---

## Code Structure Patterns

### Server Component (Page)

```typescript
// app/(platform)/courses/page.tsx
// Responsibility: orchestrate data fetching and compose feature components

import { Suspense } from 'react';
import { CourseList, getCourses } from '@/features/courses';
import { CourseListSkeleton } from '@/features/courses';

export default async function CoursesPage() {
  // Data fetching happens inside the Server Component
  const courses = await getCourses();
  
  return (
    <main>
      <h1>Course List</h1>
      <Suspense fallback={<CourseListSkeleton />}>
        <CourseList courses={courses} />
      </Suspense>
    </main>
  );
}
```

### Feature Component

```typescript
// features/courses/components/CourseCard.tsx
// Responsibility: pure UI presentation with props

import { Card } from '@/components/ui/card';
import type { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card>
      <h3 className="text-slate-900 font-bold">{course.title}</h3>
      <p className="text-slate-600">{course.description}</p>
    </Card>
  );
}
```

### Server Action

```typescript
// features/auth/actions/login.ts
'use server';

import { redirect } from 'next/navigation';
import { loginSchema } from '../schemas/loginSchema';

export async function login(prevState: any, formData: FormData) {
  // 1. Transform FormData
  const rawData = Object.fromEntries(formData);
  
  // 2. Validate using shared Zod schema
  const result = loginSchema.safeParse(rawData);
  
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }
  
  // 3. Execute business logic
  // ... authentication logic
  
  // 4. Redirect
  redirect('/dashboard');
}
```

### Client Component with Form

```typescript
// features/auth/components/LoginForm.tsx
'use client';

import { useActionState } from 'react';
import { login } from '../actions/login';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, null);
  
  return (
    <form action={formAction}>
      <Input 
        name="email" 
        type="email"
        aria-describedby="email-error"
      />
      {state?.error?.email && (
        <p id="email-error" role="alert" className="text-red-500">
          {state.error.email}
        </p>
      )}
      
      <Button disabled={isPending}>
        {isPending ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  );
}
```

### Feature Index (Public API)

```typescript
// features/auth/index.ts
// 🚧 Public API barrier – only export what consumers need

// Components
export { LoginForm } from './components/LoginForm';
export { RegisterForm } from './components/RegisterForm';
export { UserAvatar } from './components/UserAvatar';

// Hooks
export { useCurrentUser } from './hooks/useCurrentUser';

// Actions
export { login } from './actions/login';
export { logout } from './actions/logout';
export { register } from './actions/register';

// API (Data Access)
export { getUser } from './api/getUser';
export { verifySession } from './api/verifySession';

// Types
export type { User, Session } from './types';
```

---

## Module Boundaries

### Dependency Direction Rules

```
app/ ──────────────────────────────────────────────────────────────►
  │                                                                 │
  │  Allowed to import downward                                     │
  ▼                                                                 │
features/ ─────────────────────────────────────────────────────────►
  │                                                                 │
  │  Allowed to import downward                                     │
  ▼                                                                 │
components/ ───────────────────────────────────────────────────────►
  │                                                                 │
  │  Allowed to import downward                                     │
  ▼                                                                 │
lib/ ──────────────────────────────────────────────────────────────►
```

### Forbidden Dependencies

- ❌ `components/` cannot import from `features/`
- ❌ `lib/` cannot import from `features/` or `components/`
- ❌ Feature A cannot import Feature B internals directly (must go through `index.ts`)

---

## Code Size Guidelines

| Metric | Limit |
|--------|-------|
| **Lines per file** | < 300 (split when exceeded) |
| **Lines per function** | < 50 |
| **Component props** | < 7 props (compose otherwise) |
| **Nesting depth** | < 4 levels |
| **Import count** | < 15 (split the file if necessary) |

---

## Documentation Standards

### Must Document
- Every public API exported from `index.ts`
- Complex business logic
- Non-obvious technical decisions

### Documentation Format

```typescript
/**
 * Retrieve the currently authenticated user.
 *
 * @returns User object or null when unauthenticated.
 * @example
 * const user = await getUser();
 * if (!user) redirect('/login');
 */
export async function getUser(): Promise<User | null> {
  // ...
}
```

### README Expectations
- Every feature module ships with a short README describing its responsibility.
- Complex features should document their internal architecture.
